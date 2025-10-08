const crmMessageTemplate = require("./seeders/crm_message_templates_seeder");
const emailConfiguration = require("./seeders/email_configuration_seeder");
const emailStrings = require("./seeders/email_strings_seeder");

// run each seeder which we want to migrate one by one

// mysql migration for crm message template table, uncomment bellow function

// crmMessageTemplate().catch((err) => {
//   console.error(err);
//   process.exit(1);
// });

// mysql migration for email configuration table, uncomment bellow function

// emailConfiguration().catch((err) => {
//   console.error(err);
//   process.exit(1);
// });

// mysql migration for email strings table, uncomment bellow function

// emailStrings().catch((err) => {
//   console.error(err);
//   process.exit(1);
// });
