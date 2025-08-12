abstract class  Job {
    type:string
    constructor(type:string){
        this.type=type
    }
     printType():string{
        return ``
     }
     abstract calculateSalary()
     
}

class partimeJob extends Job{
     workingHour:number
     constructor(type:string,workingHour:number){
        super(type)
        this.workingHour=workingHour
     }
     printType(): string {
         return `${this.type}`
     }
     calculateSalary() {
         return console.log(`luong la:${30000 *this.workingHour} `)
     }
}

class fulltimeJob extends Job{
    constructor(type:string){
        super(type)
    }
    printType(): string {
        return `${this.type}`
    }
     calculateSalary() {
         return console.log(`luong la:${10000000} `)
     }
}
const Taxi=new partimeJob("lai xe",20)
console.log(Taxi.printType())
Taxi.calculateSalary()

const ITDev=new fulltimeJob("Lap Trinh")
console.log(ITDev.printType())
ITDev.calculateSalary()