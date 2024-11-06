const mongoose = require('mongoose');

const uri = "mongodb+srv://app:SpendSmartC09@cluster0.ucoo5.mongodb.net/";

mongoose.connect(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.error("MongoDB connection error:", err));
  
module.exports = mongoose;