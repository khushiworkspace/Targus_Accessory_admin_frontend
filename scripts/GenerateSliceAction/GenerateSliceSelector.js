// Require the built-in 'fs' module for working with the file system
const fs = require("fs");

const capitalizeFirstLetter = require("../utils/capitalizeFirstLetter");

function generateSliceSelector(moduleName) {
  // Define the file name as the module name with 'SliceSelector.ts' appended
  const fileName = `${moduleName}SliceSelector.ts`;

  const capitalizeName = capitalizeFirstLetter(moduleName);

  const dirPath = `./src/generatedSliceSelector`;

  const fileContent = `
  import { useSelector } from 'react-redux';
  import { RootState } from '../redux/store';
  

  const { set${capitalizeName}, perPage, currentPage,totalPage, searchTerm,loading,sortBy,sortColumn } = useSelector((state: RootState) => state.${moduleName});


  `;

  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath);
  }

  // Write the generated file to the './src/generatedSliceSelector/' directory
  fs.writeFile(`${dirPath}/${fileName}`, fileContent, (err) => {
    if (err) throw err; // If an error occurs, throw an exception
    console.log(`${fileName} has been created!`); // Otherwise, log a success message to the console
  });
}

module.exports = generateSliceSelector;
