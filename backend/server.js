require("dotenv").config()
const app  = require("./src/App");
const connectDb = require("./src/db/db");
connectDb();

app.listen(process.env.PORT,()=>{
    console.log(`server is running on port ${process.env.PORT}`);
})
