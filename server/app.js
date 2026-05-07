var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
require("dotenv").config();
const cors = require("cors");
const connectDB = require("./config/db");
const contactRouter = require("./routes/contact");

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');

connectDB();

var app = express();

app.use(logger('dev'));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use("/api/contact", contactRouter);

app.use('/', indexRouter);
app.use('/users', usersRouter);

module.exports = app;
