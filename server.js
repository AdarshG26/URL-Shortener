const express = require("express");
const mongoose = require("mongoose");
const {shortenUrl, getOriginalUrl} = require('./controllers/url.js')
const app = express();

const port = 3000;

app.use(express.urlencoded({extended: true}))

mongoose
  .connect("mongodb://localhost:27017/URL_Shortener_db")
  .then(() => console.log("MongoDB connected"))
  .catch((error) => console.log(error));

app.get('/', (req, res)=>{
    res.render("index.ejs", {shortURL: null})
})

app.post('/shorten', shortenUrl)

app.get('/:shortcode', getOriginalUrl)

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
