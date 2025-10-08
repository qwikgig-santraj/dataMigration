const mongoose = require("mongoose");

const crm_message_templates_schema = new mongoose.Schema({
  id: {type: Number, required: true},
  type: {type: String, enum: ["Email", "Sms"], required: true},
  to_status_id: {type: Number},
  disposition_id: {type: Number},
  flag: {type: String},
  team_id: {type: Number},
  reminder_type: {type: String, enum: ["Default", "24", "48", "72"]},
  subject: {type: String},
  body: {type: String},
  created_at: {type: Date},
  updated_at: {type: Date},
});

// Optional: if you want MongoDB to auto-manage createdAt and updatedAt
crm_message_templates_schema.set("timestamps", {
  createdAt: "created_at",
  updatedAt: "updated_at",
});

module.exports = mongoose.model(
  "crm_message_templates",
  crm_message_templates_schema
);
