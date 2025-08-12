interface ChangeSpeed {
    speedUp(): number;
    slowDown(): number;
    stop(): number;
}

class Vehicle implements ChangeSpeed {
    private speed: number;
    constructor(speed: number) {
        this.speed = speed;
    }
    speedUp(): number {
        this.speed += 10;
        return this.speed;
    }
    slowDown(): number {
        this.speed -= 10;
        if (this.speed < 0) this.speed = 0;
        return this.speed;
    }
    stop(): number {
        this.speed = 0;
        return this.speed;
    }
}

const xeMay = new Vehicle(50);
console.log("Toc do ban dau:", xeMay.speedUp());    
console.log("Giam toc:", xeMay.slowDown());         
console.log("Giam toc:", xeMay.slowDown());        
console.log("Dung xe:", xeMay.stop());            
