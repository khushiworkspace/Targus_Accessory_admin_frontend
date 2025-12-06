const generateFile = require("../GenerateFormsFields/GenerateFile");
const capitalizeFirstLetter = require("../utils/capitalizeFirstLetter")
const { faker } = require("@faker-js/faker");

  function generateEditInitialValues (field)  {
    return `${field}:"${faker.random.alphaNumeric(5)}"`
  }
  
  function generateAddInitialValues (field)  {
    return `${field}:""`
  }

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


  function generateAddEdit(fieldArray, tab) {
  
  const dirPath = `./src/generatedAddEdit/${tab}`;  
  const tabName  = capitalizeFirstLetter(tab)
  const AddfileName = `Add${tabName}.tsx`;
  const EditfileName = `Edit${tabName}.tsx`;
  try {
    const fields = fieldArray.split(",").map((field) => {
      return getInputandType(field);
    });

    const InitialEditValuesContent = fields
      .map((field) => {
        return generateEditInitialValues(field.name);
      })
      .join(",");

      const InitialAddValuesContent = fields
      .map((field) => {
        return generateAddInitialValues(field.name);
      })
      .join(",");


      const EditContent = `
      import React from 'react'
      import ${tabName}FormModal from '../../generatedFormModal/${tabName}FormModal'

      const initialValues={${InitialEditValuesContent}}
      
      const Edit${tabName}=({currentRecord}:{currentRecord?:any})=> {
        return (
          <div>
           <${tabName}FormModal isEdit={true} currentRecord={
            initialValues }/> 
          </div>
        )
      }
      
      export default Edit${tabName}

      `;

      const AddContent = `
      import React from 'react'
      import ${tabName}FormModal from '../../generatedFormModal/${tabName}FormModal'
      
      const initialValues={${InitialAddValuesContent}}

      const Add${tabName}=({currentRecord}:{currentRecord?:any})=> {
        return (
          <div>
           <${tabName}FormModal isEdit={false} currentRecord={
            initialValues 
           }/> 
          </div>
        )
      }
      
      export default Add${tabName}
         `;



      generateFile(dirPath, AddfileName, `${AddContent}`);
      generateFile(dirPath, EditfileName, `${EditContent}`);
    
  } catch (err) {
    console.error(err);
  } finally {
  }
}

module.exports = generateAddEdit;