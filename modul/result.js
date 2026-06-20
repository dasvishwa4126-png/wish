const mongoose = require('mongoose');
const Schema = mongoose.Schema;


const Resultschema = new Schema({
  name:String,
  fname: String,
  Number: Number,
  date: Number

});


const RESULT = mongoose.model("RESULT",Resultschema)
module.exports = RESULT