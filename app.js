process.env.UV_THREADPOOL_SIZE = 128;
require('dotenv').config();
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var cors = require("cors");
const auth = require("./controllers/authentication");
var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var postsRouter = require('./routes/posts');
var cvRouter = require('./routes/cv');
var suggestionRouter = require("./routes/suggestions");
var subscriptionRouter = require('./routes/subscription');

var app = express();

app.use(logger('dev'));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

auth.initialize(app);

//Enable Frontend
//app.use(express.static(path.join(__dirname, './frontend')));


app.use('/app/users', usersRouter);
app.use('/app/posts', postsRouter);
app.use('/app/cv', cvRouter);
app.use('/app/', indexRouter);
app.use('/suggestions', suggestionRouter);
app.use('/app/subscription', subscriptionRouter);

//Enable Frontend
/* app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, './frontend/index.html'));
});
 */

app.use(function (err, req, res, next) {
    if (err.name === 'UnauthorizedError') {
        res.status(401).json({ error: true, msg: "Invalid Token Provided." });
    }
});

module.exports = app;
