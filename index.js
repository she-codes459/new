require('dotenv').config();
const express = require('express');
const app = express();
console.log(process.env.MY_NAME);
console.log(process.env.PORT);
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.get('/twitter', (req, res) => {
    res.send('alkadotcom');
});
app.get('/login',(req,res) =>{
  res.send('<h1>please login at chai code</h1>');
});
app.get('/youtube',(req,res)=> {
  res.send("<h2> chai aur code</h2>");
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});
