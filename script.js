const myLibrary = [];
const newBookBtn = document.querySelector("button.new");
const cancelBtn = document.querySelector("button[value=cancel]");
const confirmBtn = document.getElementById("confirmBtn");
const bookForm = document.querySelector("#book-dialog > form");
const modal = document.querySelector("dialog#book-dialog");

function Book(title, author, pages, status) {
   this.title = title;
   this.author = author;
   this.pages = pages;
   this.status = status;

   this.id = crypto.randomUUID();
}

function addBookToLibrary(title, author, pages, status) {
   const newBook = new Book(title, author, pages, status);

   myLibrary.push(newBook);

   renderLibrary();
}

function createTag(tagName, className, content) {
   const element = document.createElement(tagName);
   if(className){
      element.classList.add(className);
   }
   element.textContent = content;
   return element;
}

function createBookCard(book) {
   const bookCard = createTag("div", "book-card");

   const bookTitle = createTag("h3", "title");
   bookTitle.textContent = book.title;

   const bookAuthor = createTag("p", "author", "Author: ");
   bookAuthor.appendChild(createTag("span", "", book.author));

   const bookPages = createTag("p", "pages", "Pages: ");
   bookPages.appendChild(createTag("span", "", `${book.pages} pages`));

   const bookStatus = createTag("p", "status", "Status: ");
   bookStatus.appendChild(createTag("span", "", book.status));

   bookCard.appendChild(bookTitle);
   bookCard.appendChild(bookAuthor);
   bookCard.appendChild(bookPages);
   bookCard.appendChild(bookStatus);

   return bookCard;
}

function renderLibrary() {
   const library = document.querySelector("div.library");

   library.textContent = "";

   myLibrary.forEach(book => {
      const bookCard = createBookCard(book);
      library.appendChild(bookCard);
   });
}

newBookBtn.addEventListener("click", () => {
   modal.showModal();
});

document.addEventListener('DOMContentLoaded', () => {
   addBookToLibrary("The Hobbit", "J.R.R Tolkien", 295, "not read yet");
   addBookToLibrary("1984", "George Orwell", 328, "not read yet");
   addBookToLibrary("Dune", "Frank Herbert", 412, "not read yet");
});

confirmBtn.addEventListener("click", (event) => {
   event.preventDefault();

   const bookTitle = document.querySelector("input#book-title").value;
   const bookAuthor = document.querySelector("input#book-author").value;
   const bookPages = document.querySelector("input#book-author").value;
   const bookStatus = document.querySelector("select#book-status").value;

   addBookToLibrary(bookTitle, bookAuthor, bookPages, bookStatus);

   modal.close();
   bookForm.reset();
});

cancelBtn.addEventListener("click", () => {
   bookForm.reset();
   modal.close();
});

