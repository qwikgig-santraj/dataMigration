const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const connectDB = require("../config/db"); // import the DB config
const CrmMessageTemplate = require("../models/crm_message_templates");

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
    "crm_message_templates.json"
  );

  if (!fs.existsSync(filePath)) {
    console.error("❌ JSON file not found at:", filePath);
    process.exit(1);
  }

  // Read and parse JSON
  const rawData = fs.readFileSync(filePath, "utf8");
  const records = JSON.parse(rawData);

  // Transform JSON records to match crm message template schema
  const transformed = records.map((record) => ({
    id: record.id ? Number(record.id) : null,
    type: ["Email", "Sms"].includes(record.type) ? record.type : null,
    to_status_id: record.to_status_id ? Number(record.to_status_id) : null,
    disposition_id: record.disposition_id
      ? Number(record.disposition_id)
      : null,
    flag: record.flag || null,
    team_id: record.team_id ? Number(record.team_id) : null,
    reminder_type: ["Default", "24", "48", "72"].includes(record.reminder_type)
      ? record.reminder_type
      : null,
    subject: record.subject || null,
    body: record.body || null,
    created_at: toMongoDate(record.created_at),
    updated_at: toMongoDate(record.updated_at, record.created_at),
  }));

  // Optional: clear existing data
  await CrmMessageTemplate.deleteMany({});
  console.log("Existing data cleared for crm message template");

  // Insert in batches
  const batchSize = 10;
  let insertedCount = 0;
  for (let i = 0; i < transformed.length; i += batchSize) {
    const batch = transformed.slice(i, i + batchSize);
    await CrmMessageTemplate.insertMany(batch);
    insertedCount += batch.length;
    console.log(`✅ Inserted ${insertedCount}/${transformed.length} records`);
  }

  console.log("🎉 Seeding completed for crm message template");
  await mongoose.disconnect();
}

module.exports = seedDatabase;
