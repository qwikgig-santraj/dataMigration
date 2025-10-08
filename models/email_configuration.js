const mongoose = require("mongoose");

const emailConfigurationSchema = new mongoose.Schema({
  id: {type: Number, required: true},
  sms_sender_name: {type: String},
  sender_name: {type: String},
  sender_email_address: {type: String},
  mail_host: {type: String, required: true},
  mail_port: {type: Number, required: true},
  mail_username: {type: String, required: true},
  mail_password: {type: String, required: true},
  lender_mail_host: {type: String},
  lender_mail_port: {type: Number},
  lender_mail_username: {type: String},
  lender_mail_password: {type: String},
  email_footer: {type: String},
  email_footer_logo: {type: String},
  website_url: {type: String},
  telephone: {type: String},
  fax: {type: String},
  instagram: {type: String},
  twitter: {type: String},
  facebook: {type: String},
  linkedIn: {type: String},
  regulatory: {type: String},
  team_id: {type: Number, required: true},
  ctype_id: {type: Number},
  user_id: {type: Number, required: true},
  description: {type: String},
  inbox_name: {type: String},
  created_at: {type: Date},
  updated_at: {type: Date},
});

// Optional: if you want MongoDB to auto-manage createdAt and updatedAt
emailConfigurationSchema.set("timestamps", {
  createdAt: "created_at",
  updatedAt: "updated_at",
});

module.exports = mongoose.model(
  "email_configuration",
  emailConfigurationSchema
);
