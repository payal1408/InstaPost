require("dotenv").config()
const app = require('./src/app')
const postModel = require('./src/model/model')
const connectDB = require('./src/db/db')


connectDB();
app.listen(3000, (req, res) => {
    console.log("server is connected on the port 3000")
})