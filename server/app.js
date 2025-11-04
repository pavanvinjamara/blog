// import 
const express =  require('express');
const cookieParser =  require('cookie-parser');

const app = express();


//Middleware
app.use(express.json());
app.use(cookieParser());

//Routes
// app.use('/api', require('./src/routes/index'));


module.exports = app;




