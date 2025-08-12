// Abstract class Animal implements IAnimal
class Animal {
    constructor(name, age, category, foodType) {
        this.name = name;
        this._age = age;
        this.category = category;
        this.foodType = foodType;
    }
    // Getter và setter cho age (đóng gói)
    get age() {
        return this._age;
    }
    set age(value) {
        if (value >= 0)
            this._age = value;
        else
            console.warn("Age must be >= 0");
    }
    getDetails() {
        return `Tên: ${this.name}, Tuổi: ${this.age}, Thể loại: ${this.category}, Loại thức ăn: ${this.foodType}`;
    }
}
// Mammal class (Thú có vú)
class Mammal extends Animal {
    constructor(name, age, foodType, furColor) {
        super(name, age, "Thú có vú", foodType);
        this._furColor = furColor;
    }
    get furColor() {
        return this._furColor;
    }
    set furColor(value) {
        this._furColor = value;
    }
    sound() {
        return "Tiếng kêu của thú có vú";
    }
    move() {
        return "Chạy";
    }
    feed() {
        return `Ăn ${this.foodType}`;
    }
}
// Bird class (Chim)
class Bird extends Animal {
    constructor(name, age, foodType, wingSpan) {
        super(name, age, "Chim", foodType);
        this._wingSpan = wingSpan;
    }
    get wingSpan() {
        return this._wingSpan;
    }
    set wingSpan(value) {
        if (value > 0)
            this._wingSpan = value;
        else
            console.warn("Wing span must be positive");
    }
    sound() {
        return "Tiếng hót của chim";
    }
    move() {
        return "Bay";
    }
    feed() {
        return `Ăn ${this.foodType}`;
    }
}
// Reptile class (Bò sát)
class Reptile extends Animal {
    constructor(name, age, foodType, venomous) {
        super(name, age, "Bò sát", foodType);
        this._venomous = venomous;
    }
    get venomous() {
        return this._venomous;
    }
    set venomous(value) {
        this._venomous = value;
    }
    sound() {
        return "Âm thanh bò sát";
    }
    move() {
        return "Bò";
    }
    feed() {
        return `Ăn ${this.foodType}`;
    }
}
// Zookeeper class (Người chăm sóc)
class Zookeeper {
    constructor() {
        this.lastCareTimes = new Map();
        this.healthStatus = new Map();
    }
    careForAnimal(animal) {
        // Mô phỏng tắm + kiểm tra sức khỏe
        console.log(`Chăm sóc cho động vật: ${animal.name}`);
        this.lastCareTimes.set(animal, new Date());
        this.healthStatus.set(animal, "Sức khỏe tốt");
    }
    report(animal) {
        const lastCare = this.lastCareTimes.get(animal);
        const health = this.healthStatus.get(animal) || "Không có thông tin sức khỏe";
        console.log(`--- Báo cáo cho ${animal.name} ---`);
        console.log(animal.getDetails());
        console.log(`Âm thanh: ${animal.sound()}`);
        console.log(`Hành vi di chuyển: ${animal.move()}`);
        console.log(`Chế độ ăn: ${animal.feed()}`);
        console.log(`Tình trạng sức khỏe: ${health}`);
        console.log(`Thời gian chăm sóc gần nhất: ${lastCare ? lastCare.toLocaleString() : "Chưa được chăm sóc"}`);
    }
}
// Demo đa hình với mảng động vật
const animals = [
    new Mammal("Chó", 5, "thịt", "nâu"),
    new Bird("Chim bồ câu", 2, "hạt", 35),
    new Reptile("Rắn độc", 3, "chuột", true),
];
// Duyệt và gọi move, sound
animals.forEach(animal => {
    console.log(`${animal.name}: ${animal.move()}, ${animal.sound()}`);
});
// Dùng Zookeeper chăm sóc và báo cáo
const keeper = new Zookeeper();
animals.forEach(animal => keeper.careForAnimal(animal));
animals.forEach(animal => keeper.report(animal));
