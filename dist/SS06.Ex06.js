class Student {
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
    getInfo() {
        return `Id:${this.id} Name:${this.name}`;
    }
    getId() {
        return this.id;
    }
    setName(newName) {
        this.name = newName;
    }
}
let allStudent = [];
allStudent.push(new Student("1", "quydz"));
allStudent.push(new Student("2", "quydz2"));
allStudent.push(new Student("3", "quydz3"));
allStudent.push(new Student("4", "quydz4"));
allStudent.push(new Student("5", "quydz5"));
allStudent.push(new Student("6", "quydz6"));
class Classroom {
    constructor(students) {
        this.students = students;
    }
    showStudent() {
        this.students.forEach(s => {
            console.log(s.getInfo());
        });
    }
    addStudent(id, name) {
        this.students.push(new Student(id, name));
    }
    filterStudent(id) {
        const a = this.students.filter(s => {
            return s.getId() === id;
        });
        if (a.length > 0) {
            a.forEach(s => console.log(`Tim thay:` + s.getInfo()));
        }
        else {
            console.log(`Khong tim thay`);
        }
    }
    addStudentInClass() {
        if (allStudent.length > 0) {
            this.students.push(...allStudent.splice(0, 1));
        }
    }
    removeStudent() {
        if (this.students.length > 0) {
            allStudent.push(...this.students.splice(0, 1));
        }
    }
    editStudent(id, name) {
        let a = this.students.find(e => e.getId() === id);
        if (a) {
            a.setName(name);
        }
    }
}
console.log("class 1");
const class1 = new Classroom([]);
class1.addStudent("10", "quydz10");
class1.addStudentInClass();
class1.addStudentInClass();
class1.addStudentInClass();
class1.showStudent();
class1.filterStudent("1");
class1.removeStudent();
class1.removeStudent();
class1.editStudent("3", "quydzhaha");
class1.showStudent();
console.log("\n class 2");
const class2 = new Classroom([]);
class2.addStudent("10", "quydz10");
class2.addStudentInClass();
class2.addStudentInClass();
class2.addStudentInClass();
class2.showStudent();
class2.filterStudent("6");
