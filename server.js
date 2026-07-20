const express = require("express");

const app = express();
const PORT = 8000;

// MIDDLEWARE
app.use(express.json());
app.use(express.static("public"));
// Temporary database
let books = [];
let nextId = 1;
//Get all books
app.get("/books", (req,res) => {
    res.json(books);
})
//Add  a new book
app.post("/books",(req,res) => {
    const {title, author, category} = req.body;

    if(!title || !author || !category){
        return res.status(400).json({
            message:"all fields are requried"
        })
    }
    const book = {
        id: nextId++,
        title, 
        author,
        category
    };
    books.push(book);
    res.status(201).json({message:" Book added succesfully",
        book: book
    });
});
// Delete a book
app.delete("/books/:id",(req,res)=>{
    const id = Number(req.params.id);
    const index = books.findIndex(book => book.id === id);
    if(index === -1){
        return res.status(400).json({
        message: "Book not found"
    });
}
    books.splice(index,1)
    res.json({message: "Book deleted sucessfully"});
})
// Update a book
app.put("/books/:id", (req,res) => {
     const id = Number(req.params.id);
     const {title, author, category} = req.body;
     const book = books.find(book => book.id === id);
     if(!book){
        return res.status(400).json({
            message: "Book not found"
        });
     }
     book.title = title;
     book.author = author;
     book.category = category;
     res.json({message:"Book update successfully", book})
})
app.listen(PORT, () => {
    console.log("Server is running on port 8000");
});