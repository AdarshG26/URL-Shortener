const Url = require('../models/URL.js')
const shortid = require('shortid')

const shortenUrl = async (req, res)=>{
    try {
        const longURL = req.body.longURL;
        const shortCode = shortid.generate();

        const shortURL = `http://localhost:3000/${shortCode}`

        // saving to database
        const newUrl = new Url({ longURL, shortCode })
        await newUrl.save()
        console.log('Short url saved: ', newUrl);
        
        res.render("index.ejs", {shortURL})

    } catch (err) {
        console.log(err);
        res.json({error: 'Internal server error'})
    }
}


const getOriginalUrl = async(req, res)=>{
    try {
        const shortCode = req.params.shortcode
        
        // finding in db
        const originalUrl = await Url.findOne({shortCode})
        if(originalUrl){
            res.redirect(originalUrl.longURL)
        } else{
            res.json({message: "Invalid shortcode"})
        }

    } catch (err) {
        console.log(err);
        res.json({error: 'Internal server error'})
    }
}

module.exports = {shortenUrl, getOriginalUrl}