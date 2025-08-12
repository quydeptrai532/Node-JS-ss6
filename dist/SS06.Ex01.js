class Shape {
    constructor(name) {
        this.name = name;
    }
    getName() {
        return this.name;
    }
}
class Rectangle extends Shape {
    constructor(name, width, height) {
        super(name);
        this.width = width;
        this.height = height;
    }
    getSize() {
        console.log(`${this.getName()}` + `${this.width}` + `${this.height}`);
    }
}
const a = new Rectangle("hinh vuong", 10, 10);
a.getSize();
