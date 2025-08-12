// Interface IAnimal
interface IAnimal {
  name: string;
  age: number;
  category: string;

  sound(): string;
  getDetails(): string;
  move(): string;
  feed(): string;
}

// Abstract class Animal implements IAnimal
abstract class Animal implements IAnimal {
  name: string;
  private _age: number;
  category: string;
  foodType: string;

  constructor(name: string, age: number, category: string, foodType: string) {
    this.name = name;
    this._age = age;
    this.category = category;
    this.foodType = foodType;
  }

  // Getter và setter cho age (đóng gói)
  get age(): number {
    return this._age;
  }
  set age(value: number) {
    if (value >= 0) this._age = value;
    else console.warn("Age must be >= 0");
  }

  getDetails(): string {
    return `Tên: ${this.name}, Tuổi: ${this.age}, Thể loại: ${this.category}, Loại thức ăn: ${this.foodType}`;
  }

  abstract sound(): string;
  abstract move(): string;
  abstract feed(): string;
}

// Mammal class (Thú có vú)
class Mammal extends Animal {
  private _furColor: string;

  constructor(name: string, age: number, foodType: string, furColor: string) {
    super(name, age, "Thú có vú", foodType);
    this._furColor = furColor;
  }

  get furColor(): string {
    return this._furColor;
  }
  set furColor(value: string) {
    this._furColor = value;
  }

  sound(): string {
    return "Tiếng kêu của thú có vú";
  }

  move(): string {
    return "Chạy";
  }

  feed(): string {
    return `Ăn ${this.foodType}`;
  }
}

// Bird class (Chim)
class Bird extends Animal {
  private _wingSpan: number; // cm

  constructor(name: string, age: number, foodType: string, wingSpan: number) {
    super(name, age, "Chim", foodType);
    this._wingSpan = wingSpan;
  }

  get wingSpan(): number {
    return this._wingSpan;
  }
  set wingSpan(value: number) {
    if (value > 0) this._wingSpan = value;
    else console.warn("Wing span must be positive");
  }

  sound(): string {
    return "Tiếng hót của chim";
  }

  move(): string {
    return "Bay";
  }

  feed(): string {
    return `Ăn ${this.foodType}`;
  }
}

// Reptile class (Bò sát)
class Reptile extends Animal {
  private _venomous: boolean;

  constructor(name: string, age: number, foodType: string, venomous: boolean) {
    super(name, age, "Bò sát", foodType);
    this._venomous = venomous;
  }

  get venomous(): boolean {
    return this._venomous;
  }
  set venomous(value: boolean) {
    this._venomous = value;
  }

  sound(): string {
    return "Âm thanh bò sát";
  }

  move(): string {
    return "Bò";
  }

  feed(): string {
    return `Ăn ${this.foodType}`;
  }
}

// Zookeeper class (Người chăm sóc)
class Zookeeper {
  private lastCareTimes: Map<Animal, Date> = new Map();
  private healthStatus: Map<Animal, string> = new Map();

  careForAnimal(animal: Animal): void {
    // Mô phỏng tắm + kiểm tra sức khỏe
    console.log(`Chăm sóc cho động vật: ${animal.name}`);
    this.lastCareTimes.set(animal, new Date());
    this.healthStatus.set(animal, "Sức khỏe tốt");
  }

  report(animal: Animal): void {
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
const animals: Animal[] = [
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
