const mongoose = require('mongoose');

// mongoose scheme
let todoSchema = mongoose.Schema({
    id : mongoose.Schema.Types.ObjectId,
    title : String,
    description : String,
    createdAt : {type : Date, default : Date.now() }
});


// model - establish a mongoose schema
let todoModel = mongoose.model('Todo', todoSchema); // collection
module.exports = todoModel;