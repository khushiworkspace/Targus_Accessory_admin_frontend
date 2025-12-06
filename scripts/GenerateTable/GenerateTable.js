const readline = require("readline");

const fs = require("fs");

const capitalizeFirstLetter = require("../utils/capitalizeFirstLetter");

const generatedTableAction = require("../GenerateTableAction/GenerateTableActions");
const generatedModuleRoutes = require("../GenerateModuleRoutes/GenerateModuleRoutes");
const generatedTableSlice = require("../GenerateSlice/GenerateSlice");



function generateTable(moduleName) {

const dirPath = `./src/generatedTableList`;
const moduleNameForTable = capitalizeFirstLetter(moduleName);

  
   
    // Generate file name for module list component
    const fileName = `${moduleNameForTable}List.tsx`;
  


    // Generate code for module list component
    const fileContent = `
    import { TTableProps } from "../types/TableView";
    import TableView from "../components/TableView";

  const ${moduleNameForTable}List = ({ columns, rows, showPagination, showSearch, showPerPage, paginationData, onPageChange, onPerPageChange, handleSearchParams, searchPlaceholder }:TTableProps) => { 
   return (
    <div className='card'>
    <TableView
    columns={columns}
    rows={rows}
    showPagination={showPagination}
    showSearch={showSearch}
    showPerPage={showPerPage}
    paginationData={paginationData}
    onPageChange={onPageChange}
    onPerPageChange={onPerPageChange}
    handleSearchParams={handleSearchParams}
    searchPlaceholder={searchPlaceholder}
  />
    </div>
  );
};

export default ${moduleNameForTable}List;
    `;
    generatedTableAction(moduleName);
    generatedModuleRoutes(moduleName);
    generatedTableSlice(moduleName);

    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath);
    }
    // Write code to file
    fs.writeFile(`${dirPath}/${fileName}`, fileContent, (err) => {
      if (err) throw err;
      console.log(`${fileName} generated successfully!`);
    });

  };

  // Export the 'generateTable' function for use in other modules
  module.exports = generateTable;
