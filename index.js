const express = require('express');
const app = express();
const port=3000

const libraryRoutes=require('./Routes/LibraryRoutes')
app.use(express.json())
app.get('/',(req,res)=>{
    res.send('My library management')

})

app.use('/books',libraryRoutes)
app.listen(port, () => {
  console.log('Server is running on http://localhost:3000');
});