const TaskController= require('../controllers/tasks');
const router = require('express').Router();

//find all tasks
router.get('/', TaskController.index);

//create a new task
router.post('/create', TaskController.create);

//updaet a task
router.get('/update/:id', TaskController.edit);
router.post('/update/:id',TaskController.update);

//delete a task 
router.post('/delete/:id', TaskController.delete);
module.exports= router;