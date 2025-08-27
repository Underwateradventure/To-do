let todoModel = require('../model/todoSchema');


module.exports = getAllTodo = (req, res) => {
    // fetch data from database
    todoModel.find({}).then((data)=>{
        res.send(data);
    })
    .catch((error)=>{
        res.send("error in fetching all records")
    })
}


module.exports = aTodo = (req, res) => {
    // route parameter
    let id = req.params.id;
     //fetch data from database
     todoModel.findById(id).then((data)=>{
         res.send(data);
     })
     .catch((error)=>{
        res.send("error in fetching data")
     });
}


module.exports = edit = (req, res) => {
    //let id = req.body.id ;
    //let title = req.body.title ;
    //let description = req.body.description ;

    // destructuring
    let{id, description, title} = req.body ;

    //query database
    todoModel.findByIdAndUpdate(id, {
        title : title,
        description : description
    })
    .then((data)=>{
        console.log(data);
        res.send("Todo edited");
    })
    .catch((error)=>{
        res.send("error in editing")
    });
}


module.exports = postTodo = (req, res) => {
    //getting record from frontend
    let title = req.body.title ;
    let description = req.body.description ;
    console.log(title + description) ;

// sync the record into database
let record = new todoModel({
    title : title,
    description : description
});
// save the record
record.save();
res.send("Post made successfully");
}


module.exports = deleteTodo = (req, res) => {
    let{id} = req.body;
    //query database
    todoModel.findByIdAndDelete(id)
    .then((data)=>{
        res.send("todo deleted")
    }).catch((error)=>{
        console.log("error in deleting data");
        res.send("error in deleting data");
    });
}