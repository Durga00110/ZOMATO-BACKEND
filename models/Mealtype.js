

const mongoose = require("mongoose");
const schema = mongoose.Schema;

const mealtypeschema = new schema({
  _id: String,
  name: String,
  cotent: String,
  image: String,
});

module.exports = mongoose.model("Mealtype", mealtypeschema, "mealtype");
