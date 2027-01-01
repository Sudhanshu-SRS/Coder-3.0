const express = require("express");
const {
  createNotesController,
  getAllNotesController,
  getNoteByIdController,
  updateNotesByIdController,
  delteNoteByIdController,
} = require("../controllers/notes.controller");
const notesModel = require("../models/notes.model");


const notesRoute = express.Router();
//Create
notesRoute.post("/create", createNotesController);
//Read ALL
notesRoute.get("/allNotes", getAllNotesController);

//ReadOne
notesRoute.get("/:id",getNoteByIdController)


//Update
notesRoute.put("/:id",updateNotesByIdController)
//Delete
notesRoute.delete("/:id",delteNoteByIdController)

module.exports = notesRoute;
