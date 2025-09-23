// const mongoose = require('mongoose');
// const config = require('../Config/config');
// const connectDB = async () => {
//     try {
//         await mongoose.connect(config.mongoUrl, {
//             useNewUrlParser: true,
//             useUnifiedTopology: true,
//         });
//         console.log('MongoDB connected');
//     } catch (error) {
//         console.error('MongoDB connection error:', error);
//         process.exit(1);
//     }
// }
// module.exports = connectDB;







const mongoose = require('mongoose');
const config = require('../Config/config');

const connectDB = async () => {
  try {
    await mongoose.connect(config.mongoUrl); // bas URL pass karo
    console.log('MongoDB connected ✅');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

module.exports = connectDB;
