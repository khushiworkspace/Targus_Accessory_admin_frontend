const fs = require("fs");
const readline = require("readline");
const { promisify } = require("util");

async function generateFile(dirPath, fileName, fileContent) {
  const filePath = `${dirPath}/${fileName}`;

  // Check if the file already exists
  if (fs.existsSync(filePath)) {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });

    const question = promisify(rl.question).bind(rl);
    // Prompt the user for confirmation before overwriting the file
    const overwrite = await question(
      "file already exists. Do you want to overwrite(y/n) ? : "
    );
    if (overwrite.toLowerCase() !== "y") {
      console.log("File generation cancelled.");
      rl.close()
    } else {
      writeToFile(filePath, fileContent);
      rl.close()
    }
  } 
   else {
    writeToFile(filePath, fileContent);
  }

  function writeToFile(filePath, fileContent) {
    fs.mkdirSync(dirPath, { recursive: true }); // Create directory recursively if it doesn't exist
    fs.writeFile(filePath, fileContent, (err) => {
      if (err) throw err;
      console.log(`${fileName} has been created!`);
    });
  }
}

module.exports = generateFile;
