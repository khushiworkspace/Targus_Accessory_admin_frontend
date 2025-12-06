const fs = require('fs');



function modifyRoutes(importRoute,Route) {

// Read the file
fs.readFile('./src/app/routing/PrivateRoutes.tsx', 'utf8', (err, data) => {
  if (err) {
    console.error('Error reading file:', err);
    return;
  }

  // Find the route configuration object
  const routerIndex = data.indexOf('/>}');
  if (routerIndex === -1) {
    console.error('Route configuration not found in the file');
    return;
  }

  // Insert the new route
  const insertIndex = data.indexOf('<', routerIndex);
  const newRouteLine = `${Route}`;
  const modifiedContent =
    data.slice(0, insertIndex) +
    '\n' +
    newRouteLine +
    '\n' +
    data.slice(insertIndex);



const importIndex = modifiedContent.indexOf(`import { Route, Routes, Navigate } from "react-router-dom"`);
  if (importIndex === -1) {
    console.error('Import statement not found in the file');
    return;
  }

  // Insert the new import statement
  const newImportStatement = `${importRoute}`;
  const modifiedContentFinal = modifiedContent.slice(0, importIndex) + newImportStatement + '\n' + modifiedContent.slice(importIndex);

  // Write the modified content back to the file
  fs.writeFile('./src/app/routing/PrivateRoutes.tsx', modifiedContentFinal, 'utf8', (err) => {
    if (err) {
      console.error('Error writing file:', err);
      return;
    }

    console.log('Private Routes is modified successfully');
  });
})

}
module.exports = modifyRoutes;



