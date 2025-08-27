let express = require('express');
let router = express.Router();
let todoModel = require('./model/todoSchema.js')
let todoController = require('./controllers/todoController.js')




// to fetch all records
router.get('/all-todos',getAllTodo );


// to fetch a particular record
router.get('/a-todo/:id', aTodo);


// put request = edit
router.put('/edit-todo', edit);


// post request
router.post('/post-todo', postTodo);


// delete request
router.delete('/delete-todo', deleteTodo);



module.exports = router;