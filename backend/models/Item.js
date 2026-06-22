const mongoose = require('mongoose')

const itemSchema = new mongoose.Schema({
  userReg: String,
  contact: String,
  type: String,
  name: String,
  category: String,
  location: String,
  desc: String,
  date: String,
  status: {
    type: String,
    default: 'Active'},
  image: String

})

module.exports = mongoose.model('Item', itemSchema)