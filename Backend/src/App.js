const express = require('express');
const bookRoutes = require('./Routes/book_router');
const cors = require('cors');
const app = express();
const userRoutes = require('./Routes/user_router');
const adminRoutes = require('./Routes/admin.router')

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// app.use(cors());

app.use(cors({ origin: "http://localhost:5173" }));

app.use('/books', bookRoutes);
app.use('/users', userRoutes);
app.use('/admin',adminRoutes);

// const userRoutes = require('./Routes/user_router');
// app.use('/users', userRoutes);




module.exports = app;