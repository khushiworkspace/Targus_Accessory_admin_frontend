const fs = require('fs');



function modifyStore(importReducer,Reducer) {

// Read the file
fs.readFile('./src/redux/store.ts', 'utf8', (err, data) => {
  if (err) {
    console.error('Error reading file:', err);
    return;
  }

  // Find the reducer configuration object
  const reducerIndex = data.indexOf('reducer:');
  if (reducerIndex === -1) {
    console.error('Reducer configuration not found in the file');
    return;
  }

  // Insert the new reducer
  const insertIndex = data.indexOf('{', reducerIndex) + 1;
  const newReducerLine = `${Reducer},`;
  const modifiedContent =
    data.slice(0, insertIndex) +
    '\n' +
    newReducerLine +
    '\n' +
    data.slice(insertIndex);



const importIndex = modifiedContent.indexOf("import");
  if (importIndex === -1) {
    console.error('Import statement not found in the file');
    return;
  }

  // Insert the new import statement
  const newImportStatement = `${importReducer}`;
  const modifiedContentFinal = modifiedContent.slice(0, importIndex) + newImportStatement + '\n' + modifiedContent.slice(importIndex);

  // Write the modified content back to the file
  fs.writeFile('./src/redux/store.ts', modifiedContentFinal, 'utf8', (err) => {
    if (err) {
      console.error('Error writing file:', err);
      return;
    }

    console.log('Redux store is modified successfully');
  });
})

}
module.exports = modifyStore;


