const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema({
    title: String,
    description: String,
})

const noteModel = mongoose.model("note",noteSchema)

module.exports = noteModel

/*
CURD operations
Create - POST
Read - Get
Update - PATCH
Delete - DELETE
*/