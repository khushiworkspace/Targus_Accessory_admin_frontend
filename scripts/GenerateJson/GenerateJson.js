// Require the generate file module for generating the file
const generateFile = require("./GenerateFile");
const capitalizeFirstLetter = require("../utils/capitalizeFirstLetter");

function generateJson(moduleName, mockData, notIsolation) {
  const fileName = `${moduleName}.json`;
  const CapitaliseModuleName = `${moduleName}`.toUpperCase();
  const FirstLetterCapitalise = capitalizeFirstLetter(moduleName);

  // Define the directory path

  const dirPath = `./public/static-response/${moduleName}`;

  // Define the contents of the generated file as a template string
  const fileContent = `
  {
    "status": true,
   "data": ${mockData}
  }
  `;

  if (notIsolation) {
    return fileContent;
  } else {
    generateFile(dirPath, fileName, fileContent);
  }
}

module.exports = generateJson;
