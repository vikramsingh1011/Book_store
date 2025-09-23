const App = require('./src/App');
const connectDB = require('./src/Database/db');

const config = require('./src/Config/config');

connectDB();

App.listen(config.port, () => {
    console.log(`Server is running on port ${config.port}`);
});


