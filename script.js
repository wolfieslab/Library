const libraryContainer = document.querySelector("div.library");
const newBookBtn = document.querySelector("button.new");
const cancelBtn = document.querySelector("button[value=cancel]");
const confirmBtn = document.getElementById("confirmBtn");
const bookForm = document.querySelector("#book-dialog > form");
const modal = document.querySelector("dialog#book-dialog");
const bookTitleInput = document.getElementById("book-title");
const bookAuthorInput = document.getElementById("book-author");

class Book {
  constructor(title, author, pages, status) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.status = status;

    this.id = crypto.randomUUID();
  }

  toggleStatus() {
    this.status = this.status === "Read" ? "Not read yet" : "Read";
  }
}

class Library {
  constructor(container) {
    this.container = container;
    this.books = [];
  }

  addBook(title, author, pages, status) {
    const newBook = new Book(title, author, pages, status);
    this.books.push(newBook);
    this.render();
  }

  deleteBook(id) {
    const index = this.books.findIndex((book) => book.id === id);
    if (index !== -1) {
      this.books.splice(index, 1);
      this.render();
    }
  }

  findBook(id) {
    return this.books.find((book) => book.id === id);
  }

  render() {
    this.container.textContent = "";
    this.books.forEach((book) => {
      const bookCard = createBookCard(book);
      this.container.appendChild(bookCard);
    });
  }
}

const myLibrary = new Library(libraryContainer);

function createTag(tagName, className, content = "") {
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

function validate(element) {
   if(element.validity.valueMissing){
      if(element === bookTitleInput) {
         element.setCustomValidity("Book title must be filled");
      }
      else if (element === bookAuthorInput) {
         element.setCustomValidity("Author name must be filled");
      }
      else {
         element.setCustomValidity("This field must be filled");
      }
   }
   else if (element.validity.tooShort) {
      if(element === bookTitleInput) {
         element.setCustomValidity("Book title is too short");
      }
      else if(element === bookAuthorInput) {
         element.setCustomValidity("Author name is too short")
      }
      else {
         element.setCustomValidity("This input is too short");
      }
   }
   else {
      element.setCustomValidity("");
   }
}

newBookBtn.addEventListener("click", () => {
  modal.showModal();
});

bookTitleInput.addEventListener("input", () => validate(bookTitleInput));
bookAuthorInput.addEventListener("input", () => validate(bookAuthorInput));

bookForm.addEventListener("submit", (event) => {
   validate(bookTitleInput);
   validate(bookAuthorInput);

  if(!bookForm.checkValidity()) {
   bookForm.reportValidity();
   event.preventDefault();
   return;
  }

  event.preventDefault();

  const bookPages = document.querySelector("input#book-pages");
  const bookStatus = document.querySelector("select#book-status");

  myLibrary.addBook(bookTitleInput.value, bookAuthorInput.value, bookPages.value, bookStatus.value);

  modal.close();
  bookForm.reset();
});

cancelBtn.addEventListener("click", () => {
  bookForm.reset();
  modal.close();
});

libraryContainer.addEventListener("click", (e) => {
  const card = e.target.closest(".book-card");
  if (!card) return;

  const id = card.dataset.bookId;
  const book = myLibrary.findBook(id);

  if (e.target.closest(".deleteBtn")) {
    myLibrary.deleteBook(id);
  }

  const statusBtn = e.target.closest(".statusBtn");
  if (statusBtn && book) {
    book.toggleStatus();
    statusBtn.textContent = book.status;
    card.classList.toggle("read");
  }
});

document.addEventListener("DOMContentLoaded", () => {
  myLibrary.addBook("The Hobbit", "J.R.R Tolkien", 295, "Not read yet");
  myLibrary.addBook("1984", "George Orwell", 328, "Not read yet");
  myLibrary.addBook("Dune", "Frank Herbert", 412, "Not read yet");
  myLibrary.addBook("The Alchemist", "Paulo Coelho", 208, "Read");
  myLibrary.addBook(
    "The Fellowship of the ring",
    "J.R.R Tolkien",
    458,
    "Not read yet",
  );
  myLibrary.addBook("To Kill a Mockingbird", "Harper Lee", "", "Not read yet");
  myLibrary.addBook("Gone Girl", "Gillian Flynn", "", "Not read yet");
  myLibrary.addBook("Killing Floor", "Lee Child", " ", "Not read yet");
  myLibrary.addBook(
    "The girl with the Dragon Tattoo",
    "Stieg Larsson",
    "",
    "Not read yet",
  );
  myLibrary.addBook(
    "Murder on the Orient Express",
    "Agatha Cristie",
    "",
    "Not read yet",
  );
});
