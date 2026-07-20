// Form
const bookForm = document.getElementById("bookform");

// Inputs
const titleInput = document.getElementById("title");
const authorInput = document.getElementById("author");
const categoryInput = document.getElementById("category");

// Book List
const bookList = document.getElementById("bookList");

// Store books received from backend
let books = [];

// Store id of book being edited
let editId = null;

// -------------------- LOAD BOOKS --------------------

async function loadBooks() {
    const response = await fetch("/books");
    books = await response.json();
    displayBooks();
}

// -------------------- DISPLAY BOOKS --------------------

function displayBooks() {

    bookList.innerHTML = "";

    books.forEach((book) => {

        const card = document.createElement("div");
        card.className = "book-card";

        card.innerHTML = `
            <h3>${book.title}</h3>

            <p><strong>Author:</strong> ${book.author}</p>

            <p><strong>Category:</strong> ${book.category}</p>

            <button onclick="editBook(${book.id})">
                Edit
            </button>

            <button onclick="deleteBook(${book.id})">
                Delete
            </button>
        `;

        bookList.appendChild(card);

    });

}

// -------------------- ADD / UPDATE --------------------

bookForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const book = {

        title: titleInput.value,

        author: authorInput.value,

        category: categoryInput.value

    };

    if(editId == null){

        await fetch("/books",{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify(book)

        });

    }

    else{

        await fetch(`/books/${editId}`,{

            method:"PUT",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify(book)

        });

        editId = null;

    }

    bookForm.reset();

    loadBooks();

});

// -------------------- DELETE --------------------

async function deleteBook(id){

    await fetch(`/books/${id}`,{

        method:"DELETE"

    });

    loadBooks();

}

// -------------------- EDIT --------------------

function editBook(id){

    const book = books.find(book => book.id === id);

    titleInput.value = book.title;

    authorInput.value = book.author;

    categoryInput.value = book.category;

    editId = id;

}

// -------------------- FIRST LOAD --------------------

loadBooks();