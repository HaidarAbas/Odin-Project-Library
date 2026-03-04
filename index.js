const log = (input) => console.log(input);

class Library {
    dataBase = [];

    constructor() {};

    get dataBase() {
        return this.dataBase;
    }

    addBookToLibrary(...books) {
        for (const book of books) {
            this.dataBase.push(book);
        }
    }
}

class Book {

    constructor(title, author, pages, read) {
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.read = read;
        this.id = crypto.randomUUID();
    }

    info() {
        const wasRead = this.read ? "has beem read" : "not read yet";
        const respose = `${this.title} by ${this.author}, ${this.pages} pages, ${wasRead}`;
        return respose;
    }

    changeRead() {
        this.read = this.read ? false : true;
    }
}

class DisplayController {

    constructor() {
        
    }

    buildRow(book, library) {
        const tBodyBooks = document.querySelector("tbody");
        const rowBook = document.createElement("tr");
        rowBook.dataset["id"] = book.id;
        
        const tdBookTitle = document.createElement("td");
        tdBookTitle.textContent = book.title;
        const tdBookAuthor = document.createElement("td");
        tdBookAuthor.textContent = book.author;
        const tdBookPages = document.createElement("td");
        tdBookPages.textContent = book.pages;

        const tdBookRead = document.createElement("td");
        const spnBookRead = document.createElement("span")
        const pBookRead = document.createElement("p");
        pBookRead.textContent = book.read;
        spnBookRead.appendChild(pBookRead);
        tdBookRead.appendChild(spnBookRead);

        const tdBookId = document.createElement("td");
        tdBookId.textContent = book.id;

        const tdBookRemove = document.createElement("td");
        const btnRemoveBook = document.createElement("button");
        btnRemoveBook.classList.add("btn-remove");
        btnRemoveBook.addEventListener("click", (e) => this.removeBook(library, book, rowBook));
        tdBookRemove.appendChild(btnRemoveBook);

        const btnChangeReadStatus = document.createElement("button");
        btnChangeReadStatus.classList.add("btn-change-read");
        btnChangeReadStatus.addEventListener("click", (e) => this.changeReadStatus(book, rowBook, pBookRead));
        spnBookRead.prepend(btnChangeReadStatus);

        rowBook.append(tdBookTitle, tdBookAuthor, tdBookPages, tdBookRead, tdBookId, tdBookRemove);
        tBodyBooks.appendChild(rowBook);
    }

    buildTable(library) {
        library.dataBase.forEach(book => this.buildRow(book, library));
    }

    initalizeForm() {
        const divFormContainer = document.querySelector(".form-container");
        const formNewBook = document.getElementById("form_new_book");
        const btnNewBook = document.getElementById("btn_new_book");
        let menuVisable = false;

        btnNewBook.addEventListener("click",(e) => {
            if (!menuVisable) {
                divFormContainer.style.visibility = "visible";
                menuVisable = true;
            } else {
                divFormContainer.style.visibility = "hidden";
                menuVisable = false;
            }
        });

        btnNewBook.addEventListener("click", (e) => {
            const titleIn = document.getElementById("titleIn");
            const authorIn = document.getElementById("authorIn");
            const pagesIn = document.getElementById("pagesIn");

            if (titleIn.validity.valueMissing) {
                titleIn.setCustomValidity("Please provide a title");
            }

            if (authorIn.validity.valueMissing) {
                titleIn.setCustomValidity("Please provide an author");
            }

            if (pagesIn.validity.valueMissing) {
                titleIn.setCustomValidity("Please provide the number of pages");
            }

            log(titleIn.validity.valueMissing);
        });

        formNewBook.addEventListener("submit", (e) => {
            let formBookData = new FormData(formNewBook);
            const title = formBookData.get("titleIn");
            const author = formBookData.get("authorIn");
            const pages = formBookData.get("pagesIn");
            const read = formBookData.get("readIn") ? true : false;

            const newBook = new Book(title, author, pages, read);
            myLibrary.addBookToLibrary(newBook);
            this.buildRow(newBook, myLibrary);

            formNewBook.reset();
            
            e.preventDefault();
        });
    }

    removeBook(library, book, rowElement) {
        if (book.id === rowElement.dataset["id"]) {
            rowElement.remove();
        }
        
        library.splice(library.indexOf(book), 1);
        log(myLibrary);
    }

    changeReadStatus(book, rowElement, dataElement) {
        book.changeRead();
        
        if (book.id === rowElement.dataset["id"]) {
            dataElement.textContent = book.read;
        }

        log(myLibrary);
    }
}

let myLibrary = new Library();

const violla = new Book("We Sold Our Souls", "Grady Hendrix", 336, false);
const redMist = new Book("Memoirs of a Geisha", "Arthur Golden", 448, true);
const book4 = new Book("Magick, Liber ABA, Book 4", "Aleister Crowley", 844, true);
const bloodMeridian = new Book("Blood Meridian", "Cormac McCarthy", 368, false);

myLibrary.addBookToLibrary(violla, redMist, book4, bloodMeridian);

let displayController = new DisplayController();
displayController.buildTable(myLibrary);
displayController.initalizeForm();