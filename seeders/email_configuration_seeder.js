const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const connectDB = require("../config/db"); // import the DB config
const EmailConfiguration = require("../models/email_configuration");

// Convert MySQL datetime string to MongoDB Date
function toMongoDate(value, fallback) {
  if (!value && fallback) value = fallback;
  if (!value) return null;
  const parsed = new Date(value.replace(" ", "T"));
  return isNaN(parsed.getTime()) ? null : parsed;
}

async function seedDatabase() {
  // Connect to MongoDB using config
  await connectDB();

  // Resolve path relative to this file
  const filePath = path.join(
    __dirname,
    "..",
    "data",
    "email_configuration.json"
  );

  if (!fs.existsSync(filePath)) {
    console.error("❌ JSON file not found at:", filePath);
    process.exit(1);
  }

  // Read and parse JSON
  const rawData = fs.readFileSync(filePath, "utf8");
  const records = JSON.parse(rawData);

  // Transform JSON records to match Email configuration schema
  const transformed = records.map((record) => ({
    id: record.id ? Number(record.id) : null,
    sms_sender_name: record.sms_sender_name || null,
    sender_name: record.sender_name || null,
    sender_email_address: record.sender_email_address || null,
    mail_host: record.mail_host || null,
    mail_port: record.mail_port ? Number(record.mail_port) : null,
    mail_username: record.mail_username || null,
    mail_password: record.mail_password || null,
    lender_mail_host: record.lender_mail_host || null,
    lender_mail_port: record.lender_mail_port
      ? Number(record.lender_mail_port)
      : null,
    lender_mail_username: record.lender_mail_username || null,
    lender_mail_password: record.lender_mail_password || null,
    email_footer: record.email_footer || null,
    email_footer_logo: record.email_footer_logo || null,
    website_url: record.website_url || null,
    telephone: record.telephone || null,
    fax: record.fax || null,
    instagram: record.instagram || null,
    twitter: record.twitter || null,
    facebook: record.facebook || null,
    linkedIn: record.linkedIn || null,
    regulatory: record.regulatory || null,
    team_id: record.team_id ? Number(record.team_id) : null,
    ctype_id: record.ctype_id ? Number(record.ctype_id) : null,
    user_id: record.user_id ? Number(record.user_id) : null,
    description: record.description || null,
    inbox_name: record.inbox_name || null,
    created_at: toMongoDate(record.created_at),
    updated_at: toMongoDate(record.updated_at, record.created_at),
  }));

  // Optional: clear existing data
  await EmailConfiguration.deleteMany({});
  console.log("Existing data cleared for email configuration");

  // Insert in batches
  const batchSize = 10;
  let insertedCount = 0;
  for (let i = 0; i < transformed.length; i += batchSize) {
    const batch = transformed.slice(i, i + batchSize);
    await EmailConfiguration.insertMany(batch);
    insertedCount += batch.length;
    console.log(`✅ Inserted ${insertedCount}/${transformed.length} records`);
  }

  console.log("🎉 Seeding completed for email configuration");
  await mongoose.disconnect();
}

module.exports = seedDatabase;
