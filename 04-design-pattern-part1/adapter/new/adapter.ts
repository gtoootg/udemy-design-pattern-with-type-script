export{}

class JsonLibrary{

    getJson(){
       return [
            {
                "data1": "json_dataA",
                "data2": "json_dataB",
            },
            {
                "data1": "json_dataC",
                "data2": "json_dataD",
            }
        ];
    }
}


class JsonToCsvAdapter {
  
    private adaptee: JsonLibrary

    constructor(adaptee: JsonLibrary){
       this.adaptee = adaptee;
    }

    getCsvFromJson(){
        const json = this.adaptee.getJson();
        const header = Object.keys(json[0]).join(", ")

        const rows = json.map(el=>Object.values(el).join(", ")).join('\n')


        return header + '\n' + rows
    }
   
}

function run(){
    const jsonLibrary = new JsonLibrary();
    const adapter = new JsonToCsvAdapter( jsonLibrary)

    console.log(adapter.getCsvFromJson())
}

run()