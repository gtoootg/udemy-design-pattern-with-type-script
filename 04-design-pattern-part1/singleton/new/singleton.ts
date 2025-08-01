export {}

class Logger {
    private static instance: Logger;

    private constructor(){}


    static getLogger(){

        if(!this.instance){
            this.instance = new Logger();
        }

        return this.instance;
    } 

    output(){
        const date = new Date();

        console.log(`loggin at ${date.toLocaleDateString('ja-JP')}`)
    }
}

function run(){

   const logger = Logger.getLogger();

   logger.output();
}

run();



