const Task = require("../models/tasks");

module.exports = {
    // Get all tasks
    index: async (req, res) => {
        try {
            const tasks = await Task.find({});
            res.render("todo.ejs", { todotasks: tasks });
        } catch (error) {
            console.log(`there was an error: ${error}`);
            res.status(500).send('Server Error');
        }
    },

    // Create new task
    create: async (req, res) => {
        try {
            const firstTask = new Task({ title: req.body.title });
            await firstTask.save();
            res.redirect("/");
        } catch (error) {
            console.log(`there was an error: ${error}`);
            res.status(500).send('Server Error');
        }
    },

    // Edit task page
    edit: async (req, res) => {
        try {
            const id = req.params.id;
            const tasks = await Task.find({});
            res.render("todoEdit.ejs", { todotasks: tasks, idTask: id });
        } catch (error) {
            console.log(`there was an error: ${error}`);
            res.status(500).send('Server Error');
        }
    },

    // Update task
    update: async (req, res) => {
        try {
            const id = req.params.id;
            await Task.findByIdAndUpdate(id, { title: req.body.title });
            res.redirect("/");
        } catch (error) {
            console.log(`there was an error: ${error}`);
            res.status(500).send('Server Error');
        }
    },

    // Delete task
    delete: async (req, res) => {
        try {
            await Task.deleteOne({ _id: req.params.id });
            res.redirect("/");
        } catch (error) {
            console.log(`there was an error: ${error}`);
            res.status(500).send('Server Error');
        }
    }
}