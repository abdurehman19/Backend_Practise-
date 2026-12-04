require('dotenv').config()
const app = require('./src/app')
const connectDB = require('./src/db/db')

const port = 4000


connectDB()

app.listen(() => {
    console.log("server is runnig on port", port);

})