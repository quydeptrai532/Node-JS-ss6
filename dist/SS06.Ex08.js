class Book {
    constructor(id, title, author, stock) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.stock = stock;
        this.status = stock > 0;
    }
}
class LendedBook {
    constructor(memberId, bookId, dueDate) {
        this.memberId = memberId;
        this.bookId = bookId;
        this.dueDate = dueDate;
    }
}
class Member {
    constructor(id, name, contact) {
        this.id = id;
        this.name = name;
        this.contact = contact;
        this.lendedBooks = [];
        this.status = true; // true = active, false = blocked
    }
}
class Library {
    constructor() {
        this.books = [];
        this.members = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    showBooks() {
        this.books.forEach(book => {
            console.log(`ID: ${book.id}, Title: ${book.title}, Author: ${book.author}, Stock: ${book.stock}, Available: ${book.status}`);
        });
    }
    registerMember(id, name, contact) {
        const newMember = new Member(id, name, contact);
        this.members.push(newMember);
        console.log(`Registered member: ${name} (ID: ${id})`);
    }
    blockMember(memberId) {
        const member = this.members.find(m => m.id === memberId);
        if (!member) {
            console.log(`Member with ID ${memberId} not found.`);
            return;
        }
        member.status = false;
        console.log(`Member ${member.name} (ID: ${member.id}) has been blocked.`);
    }
    showMembers() {
        console.log("Library Members:");
        this.members.forEach(m => {
            console.log(`ID: ${m.id}, Name: ${m.name}, Contact: ${m.contact}, Status: ${m.status ? "Active" : "Blocked"}`);
        });
    }
}
// Demo sử dụng:
const newLibrary = new Library();
newLibrary.addBook(new Book("1", "quydz", "quydzhaha", 100));
newLibrary.showBooks();
newLibrary.registerMember("101", "Alice", "alice@example.com");
newLibrary.registerMember("102", "Bob", "bob@example.com");
newLibrary.showMembers();
newLibrary.blockMember("102");
newLibrary.showMembers();
