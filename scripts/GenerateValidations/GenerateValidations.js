// Require the generate file module for generating the file


const generateInput = (inputName) => {
  return `
  ${inputName}: Yup.string()
    .required('${inputName} is required.')
  `;
};

const generateCheckBox = (inputName) => {
  return `
  `;
};

const generateRadioButton = (inputName) => {
  return `
  `;
};



const generateSelect = (inputName) => {
  return `
  `;
};

function generateValidation(inputName, inputType, notIsolation) {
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

module.exports = generateValidation;
