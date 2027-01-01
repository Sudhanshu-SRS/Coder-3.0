const notesModel = require("../models/notes.model");

const createNotesController = async (req, res) => {
  try {
    let { title, discription } = req.body;

    const newNotes = await notesModel.create({ title, discription });

    return res.status(201).json({
      message: "Notes Created Sucesfully",
      data: newNotes,
    });
  } catch (error) {
    console.log("Creation Error->", error);
  }
};

const getAllNotesController = async (req, res) => {
  try {
    let allNotes = await notesModel.find();

    res.status(200).json({
      message: "All Notes Fetched Succesfully",
      data: allNotes,
    });
  } catch (error) {
    console.log("All Notes Get Error", error);
  }
};

const getNoteByIdController = async (req, res) => {
  let notesId = req.params.id;

  let noteData = await notesModel.findById(notesId);

  return res.status(200).json({
    message: "Note Fetched Succesfully",
    data: noteData,
  });
};

const updateNotesByIdController = async (req, res) => {
  try {
    let noteId = req.params.id;
    let body = req.body;
    let updatedNote = await notesModel.findByIdAndUpdate(noteId, body, {
      new: true,
    });
    return res
      .status(201)
      .json({ message: "Note Update Succesfully", data: updatedNote });
  } catch (error) {
    console.log("Update Api Error", error);
    return res.status(500).json({
      messsage: "Internal Error",
    });
  }
};

const delteNoteByIdController = async (req, res) => {
  try {
    let noteId = req.params.id;
    await notesModel.findByIdAndDelete(noteId);
    return res.status(201).json({
      message: "Note Deleted Succesfully",
    });
  } catch (error) {
    console.log("Delete Api Error", error);
    res.status(500).json({
      message: "Intenal Error",
    });
  }
};

module.exports = {
  createNotesController,
  getAllNotesController,
  getNoteByIdController,
  updateNotesByIdController,
  delteNoteByIdController
};
