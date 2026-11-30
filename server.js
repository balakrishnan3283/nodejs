const express =  require("express");
const dotenv = require("dotenv");
const server = express();
dotenv.config();
const PORT = process.env.PORT || 5000;

//server.use(express.json())
// Basic test route
server.get('/', (req, res) => {
  res.send('API is running...');
});
server.get('/hello', (req, res) => {
  res.send('Heelo bala  is running...');
});

server.listen(PORT, ()=>{
    console.log(`Server running on ${process.env.NODE_ENV} with ${PORT}`)
})


