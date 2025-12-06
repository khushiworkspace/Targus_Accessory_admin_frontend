
const generateForm = require("../GenerateForms/GenerateForms");
const generateFormWithTabs = require("../GenerateTabs/GenerateTabs");
const generateFormModal = require("../GenerateFormModal/GenerateFormModal")
const generateAddEdit = require("../GenerateAddEdit/addedit")


// Ask for module name
function generateFormWithTable () {
  const readline = require("readline");

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

rl.question("Enter module/form name: ", (moduleName) => {
  // Validate module name
  if (!moduleName) {
    console.error("Module name is required!");
    rl.close();
    return;
  }

  rl.question("Does your form have tabs (y/n)?: ", (containTab) => {
    // Validate column names
    if (containTab && containTab.toLowerCase() === "y") {
      rl.question("Enter comma-separated tab names: ", (tabs) => {
        // Validate column names
        const tabsArray = tabs.split(",");
        if (!tabs) {
          console.error("Tabs are required!");
          rl.close();
          return;
        }

        (async () => {
          for (const tab of tabsArray) {
            const formFields = await askQuestion(
              `Enter comma-separated formFields (text, select##, date#, checkbox*, radio**) for ${tab} tab: `
            );
        
            // Validate column names
            if (!formFields) {
              console.error("Form fields are required!");
              rl.close();
              return;
            }
        
            generateForm(formFields,tab)
          }
        
          rl.close();
        })();
        
        function askQuestion(question) {
          return new Promise((resolve) => {
            rl.question(question, resolve);
          });
        }

        // Call generateFormWithTabs function here
        generateFormWithTabs(moduleName, tabsArray);
      });
    } else {
      // Ask for column names
      rl.question(
        "Enter comma-separated formFields (text, select##, date#, checkbox*, radio**): ",
        (formFields) => {
          // Validate column names
          if (!formFields) {
            console.error("Form fields are required!");
            rl.close();
            return;
          }
          rl.close();
          generateForm(formFields, moduleName);
          generateFormModal(formFields,moduleName)
          generateAddEdit(formFields,moduleName)
          
        }
      );
    }
  });
})
};

module.exports = generateFormWithTable