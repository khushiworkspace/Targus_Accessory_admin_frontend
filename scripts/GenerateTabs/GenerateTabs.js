const fs = require("fs");
const capitalizeFirstLetter = require("../utils/capitalizeFirstLetter")

function generateTabs(tab) {
  return `<Tab className="nav-link text-active-primary cursor-pointer me-8 px-0">${capitalizeFirstLetter(tab)}</Tab>`;
}

function generatedTabsContent(tab) {
  return `<TabPanel className="w-100 w-md-100">
                  <${capitalizeFirstLetter(tab)}Form/>
              </TabPanel>`;
}

function generateTabsImport(tab) {
  return `import ${capitalizeFirstLetter(tab)}Form from "../generatedForms/${capitalizeFirstLetter(tab)}"`;
}

function generateFormWithTabs(moduleName, tabs) {
  const dirPath = `./src/generatedCrud`;
  const moduleNameForTable = capitalizeFirstLetter(moduleName);

  // Generate file name for module list component
  const fileName = `${moduleNameForTable}Form.tsx`;

  const tabsListContent = tabs.map((tab) => {
    return generateTabs(tab);
  }).join("");
  const tabsPanelImport = tabs.map((tab) => {
    return generateTabsImport(tab);
  }).join(";");

  const tabPanelContent = tabs.map((tab) => {
    return generatedTabsContent(tab);
  }).join("");


  // Generate code for module list component
  const fileContent = `
        import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
        import { useState, useEffect } from "react";  
        ${tabsPanelImport}

        const ${moduleNameForTable}Form = () => { 
        
        const [tabIndex, setTabIndex] = useState(0);
        return (

        <div>
        <Tabs selectedTabClassName="nav-link text-active-primary cursor-pointer me-6 border-bottom border-primary " selectedIndex={tabIndex} onSelect={(index) => setTabIndex(index)}>
        <TabList className="nav nav-stretch nav-line-tabs nav-line-tabs-2x border-transparent fs-5 fw-bolder flex-nowrap mb-md-5">
        ${tabsListContent}        
        </TabList>

        ${tabPanelContent}



      </Tabs>

        </div>
      );
    };
    
    export default ${moduleNameForTable}Form;
        `;

  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath);
  }
  // Write code to file
 fs.writeFile(`${dirPath}/${fileName}`, fileContent, (err) => {
        if (err)
            throw err;
        console.log(`${fileName} generated successfully!`);
    });

    
}

// Export the 'generateTable' function for use in other modules
module.exports = generateFormWithTabs;
