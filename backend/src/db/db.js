const mongoose = require("mongoose");

function connectDb() {
  mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => {
      console.log("Database connected successfully");
    })
    .catch((e) => {
      console.log("Some error occured",e);
    });
}

module.exports = connectDb;