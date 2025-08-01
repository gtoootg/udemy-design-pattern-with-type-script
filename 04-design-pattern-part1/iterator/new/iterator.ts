

interface IAggregate {
    getIterator(): IIterator;
}

interface IIterator{
    hasNext(): boolean;
    next();
}


class Patient{

    public id: number;
     name: string;

    constructor(id: number, name: string){
        this.id = id;
        this.name = name;
    }
}

class WaitingRoomIterator implements IIterator{
    private position: number =0;

    constructor(private aggregate: WaitingRoom){}

    hasNext(): boolean {
       return this.aggregate.getParients().length > this.position;
    }

    next(): Patient {
        if(!this.hasNext()){
            throw new Error("No more patients in the waiting room");
        }

        const patient =  this.aggregate.getParients()[this.position];
        this.position++;
        return patient
    }
}

class WaitingRoom implements IAggregate{

    private patients: Patient[] = [];

    getParients(): Patient[] {
        return this.patients;
    }

    getCount(): number{
        return this.patients.length;
    }
    checkIn(patient: Patient): void {
        this.patients.push(patient);
    }

    getIterator(): WaitingRoomIterator {
        return new WaitingRoomIterator(this);
    }
}


function run(){
    const waitingRoom = new WaitingRoom();
    waitingRoom.checkIn(new Patient(1, "John Doe"));
    waitingRoom.checkIn(new Patient(2, "Jane Doe"));
    waitingRoom.checkIn(new Patient(3, "Jim Doe"));

    const iterator = waitingRoom.getIterator();

    console.log(iterator.next());
    console.log(iterator.next());
    console.log(iterator.next());
    console.log(iterator.next());
}

