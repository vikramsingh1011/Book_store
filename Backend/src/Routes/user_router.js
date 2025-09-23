const express = require('express');
const userrouter = express.Router();
const { Signup, Login } = require('../Controller/user_controller');

userrouter.post('/Signup', Signup); 
userrouter.post('/Login', Login);




module.exports = userrouter;






