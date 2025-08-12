class Vehicle {
    constructor(speed) {
        this.speed = speed;
    }
    speedUp() {
        this.speed += 10;
        return this.speed;
    }
    slowDown() {
        this.speed -= 10;
        if (this.speed < 0)
            this.speed = 0;
        return this.speed;
    }
    stop() {
        this.speed = 0;
        return this.speed;
    }
}
const xeMay = new Vehicle(50);
console.log("Toc do ban dau:", xeMay.speedUp());
console.log("Giam toc:", xeMay.slowDown());
console.log("Giam toc:", xeMay.slowDown());
console.log("Dung xe:", xeMay.stop());
