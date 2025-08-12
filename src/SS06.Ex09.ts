// class Book {
//     id: string;
//     title: string;
//     author: string;
//     stock: number;
//     status: boolean;
//     constructor(id: string, title: string, author: string, stock: number) {
//         this.id = id;
//         this.title = title;
//         this.author = author;
//         this.stock = stock;
//         this.status = stock > 0;
//     }
// }

// class LendedBook {
//     memberId: string;
//     bookId: string;
//     dueDate: string;
//     constructor(memberId: string, bookId: string, dueDate: string) {
//         this.memberId = memberId;
//         this.bookId = bookId;
//         this.dueDate = dueDate;
//     }
// }

// class Member {
//     id: string;
//     name: string;
//     contact: string;
//     lendedBooks: LendedBook[];
//     status: boolean;
//     constructor(id: string, name: string, contact: string) {
//         this.id = id;
//         this.name = name;
//         this.contact = contact;
//         this.lendedBooks = [];
//         this.status = true;  // true = active, false = blocked
//     }
// }

// class Library {
//     books: Book[];
//     members: Member[];
//     constructor() {
//         this.books = [];
//         this.members = [];
//     }
//     addBook(book: Book) {
//         this.books.push(book);
//     }
//     showBooks() {
//         this.books.forEach(book => {
//             console.log(`ID: ${book.id}, Title: ${book.title}, Author: ${book.author}, Stock: ${book.stock}, Available: ${book.status}`);
//         });
//     }

//     registerMember(id: string, name: string, contact: string) {
//         const newMember = new Member(id, name, contact);
//         this.members.push(newMember);
//         console.log(`Registered member: ${name} (ID: ${id})`);
//     }

//     blockMember(memberId: string) {
//         const member = this.members.find(m => m.id === memberId);
//         if (!member) {
//             console.log(`Member with ID ${memberId} not found.`);
//             return;
//         }
//         member.status = false;
//         console.log(`Member ${member.name} (ID: ${member.id}) has been blocked.`);
//     }

//     showMembers() {
//         console.log("Library Members:");
//         this.members.forEach(m => {
//             console.log(`ID: ${m.id}, Name: ${m.name}, Contact: ${m.contact}, Status: ${m.status ? "Active" : "Blocked"}`);
//         });
//     }
// }

// // Demo sử dụng:
// const newLibrary = new Library();
// newLibrary.addBook(new Book("1", "quydz", "quydzhaha", 100));
// newLibrary.showBooks();

// newLibrary.registerMember("101", "Alice", "alice@example.com");
// newLibrary.registerMember("102", "Bob", "bob@example.com");

// newLibrary.showMembers();

// newLibrary.blockMember("102");

// newLibrary.showMembers();
