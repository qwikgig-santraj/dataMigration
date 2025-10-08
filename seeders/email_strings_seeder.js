const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const connectDB = require("../config/db"); // import the DB config
const EmailStrings = require("../models/email_strings");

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
  const filePath = path.join(__dirname, "..", "data", "email_strings.json");

  if (!fs.existsSync(filePath)) {
    console.error("❌ JSON file not found at:", filePath);
    process.exit(1);
  }

  // Read and parse JSON
  const rawData = fs.readFileSync(filePath, "utf8");
  const records = JSON.parse(rawData);

  // Transform JSON records to match Email strings schema
  const transformed = records.map((record) => ({
    id: record.id ? Number(record.id) : null,
    workflow_type: record.workflow_type ? Number(record.workflow_type) : 1, // default 1
    status: record.status || null,
    team_id: record.team_id ? Number(record.team_id) : null,
    ctype_id: record.ctype_id ? Number(record.ctype_id) : null,
    email_subject: record.email_subject || null,
    email_text: record.email_text || null,
    email_text_v2: record.email_text_v2 || null,
    delay_type: record.delay_type ? Number(record.delay_type) : null,
    delay_time: record.delay_time ? Number(record.delay_time) : null,
    attach_file: record.attach_file || null,
    uploaded_docs: record.uploaded_docs || null,
    updated_by: record.updated_by || null,
    created_at: toMongoDate(record.created_at),
    updated_at: toMongoDate(record.updated_at, record.created_at),
  }));

  // Optional: clear existing data
  await EmailStrings.deleteMany({});
  console.log("Existing data cleared for email string");

  // Insert in batches
  const batchSize = 10;
  let insertedCount = 0;
  for (let i = 0; i < transformed.length; i += batchSize) {
    const batch = transformed.slice(i, i + batchSize);
    await EmailStrings.insertMany(batch);
    insertedCount += batch.length;
    console.log(`✅ Inserted ${insertedCount}/${transformed.length} records`);
  }

  console.log("🎉 Seeding completed for email strings");
  await mongoose.disconnect();
}

module.exports = seedDatabase;
