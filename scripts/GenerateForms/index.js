const console = require("console");
const readline = require("readline");
const { promisify } = require("util");
const generateFormsFields = require("../GenerateFormsFields/GenerateFormsFields");
const generateFile=require("../GenerateFormsFields/GenerateFile")

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const question = promisify(rl.question).bind(rl);

const getInputandType = (string) => {
  const regex = /[#*]/;
  const found = string.match(regex);
  if (found) {
    return {
      name: string.slice(0, found.index),
      type: string.slice(found.index),
    };
  } else {
    return {
      name: string,
      type: "",
    };
  }
};

const dirPath = `./src/generatedForms`;
const fileName = `form.tsx`

async function main() {
  try {
    const fieldArray = await question("Enter comma-seperated formFields(text, select##, date#, checkbox*, radio**) : ");
    if (!fieldArray || typeof fieldArray !== "string") {
      throw new Error("Invalid formfields name");
    }

    const fields = fieldArray.split(",").map((field) => {
      return getInputandType(field);
    });

    const fieldContent = fields.map((field) => {
      return generateFormsFields(field.name, field.type,true);
    }).join("");

     rl.close();
    if(fieldContent[0]){
      generateFile(dirPath, fileName, `${fieldContent}`);
    }
   
  } catch (err) {
    console.error(err);
  } finally {
    rl.close();
  }
}

main();
