const myLibrary = [];

const library = document.querySelector("div.library");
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

Book.prototype.toggleStatus = function () {
   this.status = this.status === "Read" ? "Not read yet" : "Read";
}

function addBookToLibrary(title, author, pages, status) {
   const newBook = new Book(title, author, pages, status);

   myLibrary.push(newBook);

   renderLibrary();
}

function createTag(tagName, className, content) {
   const element = document.createElement(tagName);
   if (className) {
      element.classList.add(className);
   }
   element.textContent = content;
   return element;
}

function createBookCard(book) {
   const bookCard = createTag("div", "book-card");
   bookCard.dataset.bookId = book.id;

   const bookTitle = createTag("h3", "title");
   bookTitle.textContent = book.title;

   const bookAuthor = createTag("p", "author", "Author: ");
   bookAuthor.appendChild(createTag("span", "", book.author));

   const bookPages = createTag("p", "pages", "Pages: ");
   bookPages.appendChild(createTag("span", "", `${book.pages} pages`));

   const bookStatus = createTag("p", "status", "Status: ");
   bookStatus.appendChild(createTag("button", "statusBtn", book.status));

   const deleteButton = createTag("button", "deleteBtn");
   const deleteSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>delete</title><path d="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z" /></svg>`;

   bookCard.appendChild(bookTitle);
   bookCard.appendChild(bookAuthor);
   bookCard.appendChild(bookPages);
   bookCard.appendChild(bookStatus);
   deleteButton.innerHTML += deleteSvg;
   bookCard.appendChild(deleteButton);

   if (book.status === "Read") {
      bookCard.classList.add("read");
   }

   return bookCard;
}

function deleteBook(id) {
   const index = myLibrary.findIndex(book => book.id === id);

   if (index !== -1) {
      myLibrary.splice(index, 1);
      renderLibrary();
   }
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
   addBookToLibrary("The Hobbit", "J.R.R Tolkien", 295, "Not read yet");
   addBookToLibrary("1984", "George Orwell", 328, "Not read yet");
   addBookToLibrary("Dune", "Frank Herbert", 412, "Not read yet");
   addBookToLibrary("The Alchemist", "Paulo Coelho", 208, "Read");
   addBookToLibrary("The Fellowship of the ring", "J.R.R Tolkien", 458, "Not read yet");
   addBookToLibrary("To Kill a Mockingbird", "Harper Lee", "", "Not read yet");
   addBookToLibrary("Gone Girl", "Gillian Flynn", "", "Not read yet");
   addBookToLibrary("Killing Floor", "Lee Child", " ", "Not read yet");
   addBookToLibrary("The girl with the Dragon Tattoo", "Stieg Larsson", "", "Not read yet");
   addBookToLibrary("Murder on the Orient Express", "Agatha Cristie", "", "Not read yet");
});

confirmBtn.addEventListener("click", (event) => {
   event.preventDefault();

   const bookTitle = document.querySelector("input#book-title").value;
   const bookAuthor = document.querySelector("input#book-author").value;
   const bookPages = document.querySelector("input#book-pages").value;
   const bookStatus = document.querySelector("select#book-status").value;

   addBookToLibrary(bookTitle, bookAuthor, bookPages, bookStatus);

   modal.close();
   bookForm.reset();
});

cancelBtn.addEventListener("click", () => {
   bookForm.reset();
   modal.close();
});

library.addEventListener("click", (e) => {
   const card = e.target.closest(".book-card");
   if (!card) return;

   const id = card.dataset.bookId;
   const book = myLibrary.find(book => book.id === id);


   if (e.target.closest(".deleteBtn")) {
      deleteBook(id);
   }

   const statusBtn = e.target.closest(".statusBtn");
   if (statusBtn && book) {
      book.toggleStatus();
      statusBtn.textContent = book.status;
      card.classList.toggle("read");
   }
});

