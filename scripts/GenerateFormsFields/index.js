const readline = require("readline");
const { promisify } = require("util");

const generateFormsFields = require("./GenerateFormsFields");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const question = promisify(rl.question).bind(rl);

async function main() {
  try {
    // Prompt the user to enter field name
    const fieldName = await question("Enter field name: ");

    // Validate field name
    if (!fieldName || typeof fieldName !== "string") {
      throw new Error("Invalid field name. Please enter a valid field name.");
    }

    // Prompt the user to enter field type
    const fieldType = await question("Enter field type (text, select, date, checkbox, radio): ");

    // Validate field type
    const validFieldTypes = ["text", "select", "date", "checkbox", "radio"];
    if (!fieldType || typeof fieldType !== "string" || !validFieldTypes.includes(fieldType.toLowerCase())) {
      throw new Error("Invalid field type. Please enter a valid field type.");
    }

    rl.close()
    // Generate form fields
    generateFormsFields(fieldName.toLowerCase(), fieldType.toLowerCase());
  } catch (err) {
    console.error("An error occurred:", err.message);
  } finally {
    rl.close()
  }
}

main();
