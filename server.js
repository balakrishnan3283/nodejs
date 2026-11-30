const express =  require("express");
const dotenv = require("dotenv");
const app = express();
dotenv.config();
const PORT = process.env.PORT || 5000;

//server.use(express.json())
// Basic test route
app.get('/', (req, res) => {
  res.send('API is running...');
});
app.get('/hello', (req, res) => {
  res.send('Heelo bala  is running...');
});

app.listen(PORT, ()=>{
    console.log(`Server running on ${process.env.NODE_ENV} with ${PORT}`)
})


