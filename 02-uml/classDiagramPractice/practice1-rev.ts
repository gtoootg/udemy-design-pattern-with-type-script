import { identity } from "lodash"

class Employee{
    private id:number
    private name:string
    private salary:number
    
    work(){
        console.log("I work")
    }

    getSalary(){
        return this.salary
    }

    protected setSalary(salary:number){
        this.salary= salary;
    }
}