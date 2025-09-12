const mongoose = require("mongoose");
const foodModelSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    video:{
        type:String,
        required:true,
    },
    description:{
        type:String,
    },
    foodPartner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"foodpartner",
    }
})

const foodModel = mongoose.model("food",foodModelSchema);
module.exports = foodModel;