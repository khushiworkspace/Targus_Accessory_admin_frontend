// Require the built-in 'fs' module for working with the file system
const fs = require("fs");

// Require  a function for capitalizing the first letter of a string
const capitalizeFirstLetter = require("../utils/capitalizeFirstLetter");

// Define an asynchronous function for generating a Module Route component
function generateModuleRoutes(modulename, routetype) {
  // Capitalize the first letter of the module name
  const moduleName = capitalizeFirstLetter(modulename);

  // Define the file name as the module name with 'Routes.tsx' appended
  const fileName = `${moduleName}Routes.tsx`;

  // Define the component name as the module name with 'Routes' appended
  const componentName = `${moduleName}Routes`;
  // Define the path of the generated file 
  const dirPath = `./src/generatedModuleRoutes`;
 // Check whether Model Based Routing is required
  const ModelBasedRouting = routetype === "y" ? true : false;

// Creating Routes based on whether Model based Routing is required
  const Routes = ModelBasedRouting
    ? `
    <Route path="/" element={
      <>
      <Outlet/>
      <${moduleName}Page />
      </>
    }  
      >
    <Route
      path="/edit"
      element={
        <ModalComponent/>
      }
    />
    <Route
      path="/add"
      element={
        <ModalComponent/>
      }
    />
  </Route>

  `
    : `
    <Route
    path="/"
    element={<${moduleName}Page/>}
  />
  <Route
    path="/edit"
    element={
      <Edit${moduleName}/>
    }
  />
  <Route
    path="/add"
    element={
      <Add${moduleName}/>
    }
  />      
         `;

  // Define the contents of the generated file as a template string
  const fileContent = `
  import React, { useState,useCallback } from "react";
  import {Route, Routes,useNavigate} from 'react-router-dom'
  import ${moduleName}Page from "../generatedTablePage/${moduleName}Page";
  import ModalComponent from "../components/Modal";
  import { Outlet } from "react-router-dom";
  import Add${moduleName} from "../generatedAddEdit/${modulename}/Add${moduleName}";
  import Edit${moduleName} from "../generatedAddEdit/${modulename}/Edit${moduleName}";
  

  
  
  const ${componentName} = () => {


    return (
      <Routes> 
      ${Routes}
      </Routes>
    );
  };
  export default ${moduleName}Routes
`;



  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath);
  }

  // Write the generated file to the './src/generatedModuleRoutes/' directory
  fs.writeFile(`${dirPath}/${fileName}`, fileContent, (err) => {
    if (err) throw err; // If an error occurs, throw an exception
    console.log(`${fileName} has been created!`); // Otherwise, log a success message to the console
  });
}

// Export the 'generateModuleRoutes' function for use in other modules
module.exports = generateModuleRoutes;
