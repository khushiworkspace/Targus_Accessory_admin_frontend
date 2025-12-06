const console = require("console");
const generateFormsFields = require("../GenerateFormsFields/GenerateFormsFields");
const generateFile = require("../GenerateFormsFields/GenerateFile");
const generateInputImport = require("../GenerateFormsFields/GenerateInputImport")
const capitalizeFirstLetter = require("../utils/capitalizeFirstLetter")
const generateValidation = require("../GenerateValidations/GenerateValidations")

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
const dirPathForValidations=`./src/generatedValidations`


function generateForm(fieldArray, tab) {
  const tabName  = capitalizeFirstLetter(tab)
  const fileName = `${tabName}.tsx`;
  const fileNameForValidations=`${tabName}Schema.ts`
  try {
    const fields = fieldArray.split(",").map((field) => {
      return getInputandType(field);
    });

    const fieldContent = fields
      .map((field) => {
        return generateFormsFields(field.name, field.type, true);
      })
      .join("");

      const fieldImport = fields
      .map((field) => {
        return generateInputImport(field.name, field.type, true);
      })

    
      const final = [...new Set(fieldImport)].join("") 
      
      const validations = fields
      .map((field) => {
        return generateValidation(field.name, field.type, true);
      })
      .join(",");


      const validationContent = `
 import * as Yup from 'yup'

export const ${tabName}Schema = Yup.object().shape({
      ${validations}
});
      ` 

    const fileContent = `
      import React from 'react'
      ${final}
      
      type T${tabName}FormProp = {
        errors: any;
        isSubmitting: boolean;
        touched: any;
        getFieldProps: Function;
        setFieldValue:Function
        values:any
      }
      
      
      const ${tabName}Form=({ errors,isSubmitting, touched, getFieldProps, setFieldValue,
        values}: T${tabName}FormProp)=> {
        return (
          <div className="card w-md-100">
                      
        ${fieldContent}
      
          </div>
        )
      }
      
      export default ${tabName}Form 
      `;

    if (fieldContent[0]) {
      generateFile(dirPath, fileName, `${fileContent}`);
      generateFile(dirPathForValidations,fileNameForValidations, `${validationContent}`);
    }
  } catch (err) {
    console.error(err);
  } finally {
  }
}

module.exports = generateForm;
