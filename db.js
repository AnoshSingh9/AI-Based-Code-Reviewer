const mongoose = require('mongoose');
mongoose.connect("mongodb://127.0.0.1:27017/ReviewBase");

const userSchema = mongoose.Schema({
    username : String,
    email : String,
    password : String,
    level : String,
})
module.exports = mongoose.model("user",userSchema);