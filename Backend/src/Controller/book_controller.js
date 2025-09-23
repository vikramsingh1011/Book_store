const bookmodel = require('../Model/book_model');

module.exports.getAllBooks = async (req, res) => {
    try {
        const books = await bookmodel.find();
        res.status(200).json(books);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}