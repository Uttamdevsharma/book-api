
const express = require('express')

const router = express.Router();

let books = [
    { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
    { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee" },
    { id: 3, title: "1984", author: "George Orwell" },
    { id: 4, title: "Pride and Prejudice", author: "Jane Austen" },
    { id: 5, title: "The Catcher in the Rye", author: "J.D. Salinger" },
    { id: 6, title: "Brave New World", author: "Aldous Huxley" },
    { id: 7, title: "The Hobbit", author: "J.R.R. Tolkien" },
    { id: 8, title: "Moby-Dick", author: "Herman Melville" },
    { id: 9, title: "War and Peace", author: "Leo Tolstoy" },
    { id: 10, title: "The Alchemist", author: "Paulo Coelho" }
];


//get all books
router.get("/" , (req,res) => {
    res.status(200).json(books)
})


//post books
router.post("/" ,(req,res) => {
    const newBook = {id : books.length + 1 , ...req.body}
    books.push(newBook)

    res.status(200).json({
        message : "successfully created"      
    })

})


router.put("/:id" , (req,res) => {
    const {id} = req.params;

    findBookIndex = books.findIndex(book => book.id === parseInt(id))
    if(findBookIndex !== -1){
        books[findBookIndex] = {...books[findBookIndex] , ...req.body}
        res.status(200).json(books[findBookIndex])
    }else{
        res.status(404).json({message : "Book Not Found"})
    }

})

router.delete("/:id" ,(req,res) => {
    const {id} = req.params;
    books = books.filter(book => book.id != parseInt(id))
    res.json({
        message : "Books Deleted SuccessFully",
        books
    })
})


module.exports=router