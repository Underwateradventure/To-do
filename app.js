// DON'T GET RID OF
// mongodb+srv://saraholagbajuit:mqMAK5HQOGAlibPC@sarah16.btqrefp.mongodb.net/

let express = require("express");
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
let routes = require('./routes.js');
let env = require('dotenv').config();
let ignore = require('dotgitIgnore')()

// gets app started
let app = express();

// to recieve json data
express.json();

// set up middle ware for body parser
app.use(bodyParser.urlencoded());

// parse application/json
app.use(bodyParser.json());



// connectiong to the database
// object related mapper - (Mongodb) => mongoose
// SQL - sequelize (ORM)

mongoose.connect(process.env.DBURL)
.then(() => {
    console.log("app is connected to database");
});



// route
app.use('/', routes) ;



// setting up a port
//app.listen(pot_number, callbackFunction);
app.listen(5000, () => {
    console.log("App is running on port 5000");
});