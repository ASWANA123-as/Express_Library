let books=[
  {
    "id": 1,
    "title": "To Kill a Mockingbird",
    "author": "Harper Lee",
    "year": 1960,
    "genre": "Fiction"
  },
  {
    "id": 2,
    "title": "1984",
    "author": "George Orwell",
    "year": 1949,
    "genre": "Dystopian"
  },
  {
    "id": 3,
    "title": "The Hobbit",
    "author": "J.R.R. Tolkien",
    "year": 1937,
    "genre": "Fantasy"
  },
  {
    "id": 4,
    "title": "Sapiens: A Brief History of Humankind",
    "author": "Yuval Noah Harari",
    "year": 2011,
    "genre": "Non-Fiction"
  }
]


exports.getBook=(req,res)=>{
    res.status(200).json(books)
}

exports.getBookDetails=(req,res)=>{
    const {id}=req.params
    const findBook =books.find((b)=>b.id===parseInt(id))
    if(!findBook){
       res.status(401).json({message:'not found'})}
       else{
        res.status(200).json(findBook)
       }


}

exports.addBooks=(req,res)=>{
    const newBook=req.body
    books.push(newBook);
    res.status(201).json(books)
}
exports.editBooks=(req,res)=>{
    const {id}=req.params
    const findBook =books.find((b)=>b.id===parseInt(id))
    if(!findBook){
       res.status(401).json({message:'not found'})}
       else{
    findBook.id=id;
    findBook.title=req.body.title
    findBook.author=req.body.author
    findBook.year=req.body.year
    findBook.genre=req.body.genre
    res.status(200).json(books)
       }
}
exports.editBooksPartially=(req,res)=>{
     const {id}=req.params
    const findBook =books.find((b)=>b.id===parseInt(id))
    if(!findBook){
       res.status(401).json({message:'not found'})}
       else{
       if(req.body.title!==undefined){
        findBook.title=req.body.title
        // res.status(200).json(books)
       }
        if(req.body.author!==undefined){
        findBook.author=req.body.author
        // res.status(200).json(books)
       }
        if(req.body.year!==undefined){
        findBook.year=req.body.year
        // res.status(200).json(books)
       }
        if(req.body.genre!==undefined){
        findBook.genre=req.body.genre
        // res.status(200).json(books)
       }
       res.status(200).json(books)

       }
}
exports.deleteBooks=(req,res)=>{
    const {id}=req.params
    const index=books.findIndex((b)=>b.id==parseInt(id))
    if(index==-1){
        res.status(401).json({message:'not found'})

    }
    else{
        const deleted=books.splice(index,1)
        res.status(401).json(deleted)
    }
}