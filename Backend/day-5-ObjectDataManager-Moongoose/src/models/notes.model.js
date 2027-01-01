const mongoose = require("mongoose");

const NotesSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },

  discription: {
    type: String,
    minLenght: 10,
  },
});

const NotesModel = mongoose.model("notes", NotesSchema);

module.exports = NotesModel;
