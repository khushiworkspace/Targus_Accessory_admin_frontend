// Require the generate file module for generating the file
const generateFile = require("./GenerateFile");
const  capitalizeFirstLetter = require("../utils/capitalizeFirstLetter")

function generateRequest(moduleName,notIsolation) {
  const fileName = `${moduleName}.ts`;
  const CapitaliseModuleName=`${moduleName}`.toUpperCase()
  const FirstLetterCapitalise = capitalizeFirstLetter(moduleName)

  // Define the directory path

  const dirPath = `./src/generatedRequest`;



  // Define the contents of the generated file as a template string
  const fileContent = `
  import axios from "axios";

const BASE_URL = process.env.REACT_APP_API_URL;
const ${CapitaliseModuleName}_GET_URL = "/static-response/${moduleName}/${moduleName}.json";
const ${CapitaliseModuleName}_DELETE_URL = BASE_URL +"/${moduleName}s/";
const ${CapitaliseModuleName}_ADD_URL = BASE_URL +"/${moduleName}s/";
const ${CapitaliseModuleName}_EDIT_URL = BASE_URL +"/${moduleName}s/";


export const get${FirstLetterCapitalise} = (searchParams?: string) => {
  return axios.get(${CapitaliseModuleName}_GET_URL + "?q" + searchParams);
};

export const delete${FirstLetterCapitalise} = (Id: string) => {
  return axios.delete(${CapitaliseModuleName}_DELETE_URL +Id);
};

export const add${FirstLetterCapitalise} = (Id: string) => {
    return axios.post(${CapitaliseModuleName}_ADD_URL + Id);
  };

  export const edit${FirstLetterCapitalise} = (payload:any,Id: string) => {
    return axios.patch(${CapitaliseModuleName}_EDIT_URL + Id,payload);
  };


  `;

  if (notIsolation) {
    return fileContent;
  } else {
    generateFile(dirPath, fileName, fileContent);
  }
}

module.exports = generateRequest;
