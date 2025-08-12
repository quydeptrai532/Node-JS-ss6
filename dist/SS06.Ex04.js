class Circle {
    constructor(radius) {
        this.radius = radius;
    }
    calculateArea() {
        return Math.PI * this.radius * this.radius;
    }
    calculatePerimeter() {
        return 2 * Math.PI * this.radius;
    }
}
class Rectangle1 {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    calculateArea() {
        return this.width * this.height;
    }
    calculatePerimeter() {
        return 2 * (this.width + this.height);
    }
}
const circle = new Circle(3);
console.log("Circle area:", circle.calculateArea());
console.log("Circle perimeter:", circle.calculatePerimeter());
const rectangle = new Rectangle1(4, 5);
console.log("Rectangle area:", rectangle.calculateArea());
console.log("Rectangle perimeter:", rectangle.calculatePerimeter());
