const express = require('express');
const mongoose = require('mongoose');
const app = express();
const methodOverride = require('method-override');
//const Task = require('./models/tasks');
const router = require ('./routes/tasks');

app.use(methodOverride('_methode', {methods: ['POST', 'GET']} ));
app.set("view engine", "ejs");

app.use(express.urlencoded({extended: true}));

mongoose.connect('mongodb://127.0.0.1:27017/ToDo', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});
app.use('/',router);




app.listen(3000, () => console.log('express started'));
