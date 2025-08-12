class Job {
    constructor(type) {
        this.type = type;
    }
    printType() {
        return ``;
    }
}
class partimeJob extends Job {
    constructor(type, workingHour) {
        super(type);
        this.workingHour = workingHour;
    }
    printType() {
        return `${this.type}`;
    }
    calculateSalary() {
        return console.log(`luong la:${30000 * this.workingHour} `);
    }
}
class fulltimeJob extends Job {
    constructor(type) {
        super(type);
    }
    printType() {
        return `${this.type}`;
    }
    calculateSalary() {
        return console.log(`luong la:${10000000} `);
    }
}
const Taxi = new partimeJob("lai xe", 20);
console.log(Taxi.printType());
Taxi.calculateSalary();
const ITDev = new fulltimeJob("Lap Trinh");
console.log(ITDev.printType());
ITDev.calculateSalary();
