const mongoose = require("mongoose");

const notesSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  discription: {
    type: String,
    required: true,
    minLength: [20, "MiniMum @0 Word Required "],
  },
});

const notesModel = mongoose.model("Notes", notesSchema);

module.exports = notesModel;
