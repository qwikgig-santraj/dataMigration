const mongoose = require("mongoose");

const emailStringsSchema = new mongoose.Schema({
  id: {type: Number, required: true, unique: true}, // Primary key, auto-increment handled manually or via plugin
  workflow_type: {type: Number, default: 1}, // 1 => 'Cms', 2 => 'Dsar'
  status: {type: String, default: null},
  team_id: {type: Number, required: true},
  ctype_id: {type: Number, default: null},
  email_subject: {type: String, default: null},
  email_text: {type: String, default: null},
  email_text_v2: {type: String, required: false}, // only false while migrate data
  delay_type: {type: Number, required: true},
  delay_time: {type: Number, default: null},
  attach_file: {type: String, default: null},
  uploaded_docs: {type: String, default: null},
  updated_by: {type: String, default: null},
  created_at: {type: Date, default: null},
  updated_at: {type: Date, default: null},
});

// Optional: if you want MongoDB to auto-manage createdAt and updatedAt
emailStringsSchema.set("timestamps", {
  createdAt: "created_at",
  updatedAt: "updated_at",
});

module.exports = mongoose.model("email_strings", emailStringsSchema);
