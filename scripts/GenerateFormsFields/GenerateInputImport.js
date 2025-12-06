// Require the generate file module for generating the file

const generateFile = require("./GenerateFile");

const generateInput = (inputName) => {
  return `
  import InputField from '../components/Input'
  `;
};

const generateCheckBox = (inputName) => {
  return `
  import Checkbox from '../components/Checkbox'
  `;
};

const generateRadioButton = (inputName) => {
  return `
  import RadioButton from '../components/Radio'
  `;
};

// const generateNative = (inputName, inputType) => {
//   return `
//    <label>${inputName}</label>
//   <input
//    type = "date"
//      placeholder="Enter ${inputName}"
//      {getFieldProps("${inputName}")}
//      name = "${inputName}"
//    />
//   `;
// };

const generateSelect = (inputName) => {
  return `
  import Select from '../components/CustomSelect'
  `;
};

function generateInputImport(inputName, inputType, notIsolation) {
  const generateFileContentMain = () => {
    switch (inputType) {
      case "text":
      case "":
        return generateInput(inputName);
      case "checkbox":
      case "*":
        return generateCheckBox(inputName);
      case "radio":
      case "**":
        return generateRadioButton(inputName);
      case "date":
      case "#":
        return;
      case "select":
      case "##":
        return generateSelect(inputName);
      default:
        break;
    }
  };
  const fileContentMain = generateFileContentMain();

  const fileName = `${inputName}.tsx`;

  // Define the directory path

  const dirPath = `./src/generatedFormsFields`;

  // Define the contents of the generated file as a template string
  const fileContent = `
      ${fileContentMain}
  `;

    return fileContent;

}

module.exports = generateInputImport;
