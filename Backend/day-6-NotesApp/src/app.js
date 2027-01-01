const express = require("express");
const app = express();
const connectDb = require("./config/mongoDbC");
const notesModel = require("./models/notes.model");
const notesController = require("./controllers/notes.controller");
const notesRoute = require("./routes/notes.routes");

connectDb();
app.use(express.json());
app.get("/", (req, res) => {
  res.send("The Api Are Running ");
});

app.use("/notes",notesRoute)




module.exports = app;
