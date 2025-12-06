const readline = require("readline");

const fs = require("fs");

const capitalizeFirstLetter = require("../utils/capitalizeFirstLetter");
const generateTable = require("../GenerateTable/GenerateTable")
const generateJson = require("../GenerateJson/GenerateJson")
const generateRequest=require("../GenerateRequest/GenerateRequest")
const modifyStore = require("../Modifystore/index")
const modifyRoutes = require("../ModifyRoutes/index")
const modifySideBar = require("../ModifySideBar/index")
const generateFormWithTable = require("../GenerateCrud/index")




const { faker } = require("@faker-js/faker");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const generateColumn = (colName) => {
  return `
  { name: "${colName}", renderHeader: (rows:any) => <><b>${colName}</b></>, renderCell: (row:any) => <>{row.${colName}}</>}
  `;
};

const dirPath = `./src/generatedTablePage`;


// Ask for module name
rl.question("Enter module name: ", (moduleName) => {
  // Validate module name
  if (!moduleName) {
    console.error("Module name is required!");
    rl.close();
    return;
  }

  // Ask for column names
  rl.question("Enter comma-separated column names: ", (columnNames) => {
    // Validate column names
    if (!columnNames) {
      console.error("Column names are required!");
      rl.close();
      return;
    }

    // Generate array of columns

    const moduleNameForTable = capitalizeFirstLetter(moduleName);

    const columnsgenerated =
      "[" +
      columnNames.split(",").reduce((res, columnName, index) => {
        if (index === 0) {
          return generateColumn(columnName);
        } else {
          return res + "," + generateColumn(columnName);
        }
      }, "") +
      `,{ name: "Actions", renderHeader: (rows:any) => <><b>Actions</b></>, renderCell: (row:any) => <${moduleNameForTable}TableAction id={row.id} /> }` +
      "]";

    const columnForGeneratingRows = columnNames.split(",").map((column) => {
      return { name: column };
    });

    // Generate file name for module list component
    const fileName = `${moduleNameForTable}Page.tsx`;


    // Generate dummy data for table view
    const rows = Array.from({ length: 10 }).map((_, i) => {
      return columnForGeneratingRows.reduce((acc, col) => {
        if (col.name.toLowerCase() == "id") {
          acc[col.name] = faker.random.numeric();
        } else {
          acc[col.name] = faker.random.alphaNumeric(5);
        }
        return acc;
      }, {});
    });

    const reducerImport = `import ${moduleName}Reducer from '../generatedSlice/${moduleName}Slice'`
    const reducer = `${moduleName}:${moduleName}Reducer`
    const routeImport = `import ${moduleNameForTable}Routes from '../../generatedModuleRoutes/${moduleNameForTable}Routes'`
    const route = `<Route path="${moduleName}/*" element={<${moduleNameForTable}Routes/>} />`
    const sidebar = `<SidebarMenuItem
    to="/${moduleName}"
    icon='/media/icons/duotune/general/gen051.svg'
    title="${moduleNameForTable}s"
    fontIcon="bi-app-indicator"
  />`

    // Generate code for module list component
    const fileContent = `
import { useCallback,useEffect } from "react";    
import TableView from "../components/TableView";
import ${moduleNameForTable}TableAction from "../generatedTableActions/${moduleNameForTable}TableAction";
import Button from "../components/Button";
import Badge from "../components/Badge";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../redux/store";
import {
  setCurrentPage,
  setPerPage,
  setLoading,
  set${moduleNameForTable},
  setSearchTerm
} from "../generatedSlice/${moduleName}Slice";
import useSearchApi from "../customHooks/useSearchApi";
import { get${moduleNameForTable} } from "../generatedRequest/${moduleName}";
import { toast } from "react-toastify";
import TableSkeleton from "../components/TableSkeleton";
import ${moduleNameForTable}List from "../generatedTableList/${moduleNameForTable}List";
import { TTableProps } from "../types/TableView";
import TableLoader from "../utils/Loaders/tableLoader";
import { useNavigate } from "react-router-dom";




const columns = ${columnsgenerated}





const ${moduleNameForTable}Page = () => { 

const dispatch = useDispatch();

const {
  data,
  perPage,
  currentPage,
  totalPage,
  searchTerm,
  loading,
  sortBy,
  sortColumn,
} = useSelector((state: RootState) => state.${moduleName});


useEffect(() => {
  const fn = async () => {

    dispatch(setLoading(true));
    try {
      const response = await get${moduleNameForTable}();
      if (response.data.status) {
        setTimeout(() => {
          dispatch(set${moduleNameForTable}(response.data.data));
        }, 500);
      } else {
        setTimeout(() => {
          dispatch(set${moduleNameForTable}(response.data.data));
        }, 500);
      }
    } catch (error) {
      toast.error("Network Error");
    }
    setTimeout(() => {
      dispatch(setLoading(false));
    }, 500);
  };
  fn();
}, []);


const handlePerPageChange = useCallback(
  (value: number) => {
    dispatch(setPerPage(value));
    const searchQuery = `+"`"+"${searchTerm}"+"&"+"currentpage"+"="+"${currentPage}"+"&"+"perPage"+"="+"${value}"+"`"+`;
    doSearch(searchQuery);

  },
  [dispatch,currentPage,perPage,searchTerm]
);

const handlePageChange = useCallback(
  (value: number) => {
    dispatch(setCurrentPage(value));
    const searchQuery = `+"`"+"${searchTerm}"+"&"+"currentpage"+"="+"${value}"+"&"+"perPage"+"="+"${perPage}"+"`"+`;
    doSearch(searchQuery);
  },
  [dispatch,currentPage,perPage,searchTerm]
);


const handleSearchParams = useCallback(
  (value: string) => {
    dispatch(setCurrentPage(1))
    dispatch(setSearchTerm(value))
    const searchQuery = `+"`"+"${value}"+"&"+"currentpage"+"="+"${currentPage}"+"&"+"perPage"+"="+"${perPage}"+"`"+`;
    doSearch(searchQuery);

  },
  [currentPage,perPage,dispatch]
);

const handleAfterSearch = useCallback((value: string) => {
     
}, []);

const { doSearch,searchLoading } = useSearchApi(get${moduleNameForTable}, handleAfterSearch);

const configuration:TTableProps = {
  columns: columns,
  rows: data,
  showPagination: true,
  showSearch: true,
  showPerPage: true,
  paginationData: {
    perPage: perPage,
    currentPage: currentPage,
    totalPage: totalPage,
  },
  onPageChange: handlePageChange,
  onPerPageChange: handlePerPageChange,
  handleSearchParams: handleSearchParams,
  searchPlaceholder: "Search ${moduleNameForTable}s",
};

const navigate = useNavigate()

if (loading) {
  return <TableSkeleton rows={10} columns={6} />;
}

return (
  <>
    <div className="d-flex justify-content-between align-items-center mb-5">
      <h2>${moduleNameForTable}s</h2>
      <Button variant="primary" size="medium" handleButtonClick={()=>navigate('add')}>
        Add ${moduleNameForTable}
      </Button>
    </div>
    <${moduleNameForTable}List {...configuration} />
    {searchLoading && <TableLoader isLoading={searchLoading} loadingMessage={"loading"}/> }
  </>
);
};

export default ${moduleNameForTable}Page
    `;
     generateTable(moduleName)
     generateJson(moduleName,JSON.stringify(rows))
     generateRequest(moduleName)
     modifyStore(reducerImport,reducer)
     modifyRoutes(routeImport,route)
     modifySideBar(sidebar)
     


    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath);
    }
    // Write code to file
    fs.writeFile(`${dirPath}/${fileName}`, fileContent, (err) => {
      if (err) throw err;
      console.log(`${fileName} generated successfully!`);
    });
    rl.close();
    setTimeout(()=>{
      generateFormWithTable()
    },2000)
  });
});
