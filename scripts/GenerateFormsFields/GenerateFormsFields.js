// Require the generate file module for generating the file

const generateFile = require("./GenerateFile");

const generateInput = (inputName) => {
  return `
  <InputField {...getFieldProps("${inputName}")}   
  placeholder="Enter ${inputName}"
  error={errors.${inputName}}
  onChange={(value:string)=>setFieldValue("${inputName}",value)}
  value={values.${inputName}}
  />
  `;
};

const generateCheckBox = (inputName) => {
  return `
  < Checkbox label={"${inputName}"} {...getFieldProps("${inputName}")}/>
  `;
};

const generateRadioButton = (inputName) => {
  return `
  <RadioButton  {...getFieldProps("${inputName}")}  checked={values.${inputName} === 'option1'}  label={"option1"} onChange={()=>{
    setFieldValue("${inputName}","option1")}}/>
   <RadioButton  {...getFieldProps("${inputName}")}  checked={values.${inputName} === 'option2'} label={"option2"} onChange={()=>{
   setFieldValue("${inputName}","option2")}} />
  `;
};

const generateNative = (inputName, inputType) => {
  return `
   <label>${inputName}</label>
  <input
   type = "date"
     placeholder="Enter ${inputName}"
     {getFieldProps("${inputName}")}
     name = "${inputName}"
   />
  `;
};

const generateSelect = (inputName) => {
  return `
  <Select 
  options={[
    { value: "option1", label: "Option1" },
    { value: "option2", label: "Option2" },
    { value: "option3", label: "Option3" },
  ]}
  onChange={(value:any)=>setFieldValue("${inputName}",value)}
  value={values.${inputName}}
  label={"${inputName}"} />
  `;
};

function generateFormsFields(inputName, inputType, notIsolation) {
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
        return generateNative(inputName, inputType);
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
      <div>
      ${fileContentMain}
    </div>   
  `;

  if (notIsolation) {
    return fileContent;
  } else {
    generateFile(dirPath, fileName, fileContent);
  }
}

module.exports = generateFormsFields;
