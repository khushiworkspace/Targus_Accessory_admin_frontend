const readline = require("readline");

const fs = require("fs");

const capitalizeFirstLetter = require("../utils/capitalizeFirstLetter");

const generateSliceSelector = require("../GenerateSliceAction/GenerateSliceSelector");



const dirPath = `./src/generatedSlice`;

function generateTableSlice(moduleName) {


  // Generate file name for module list component
  const fileName = `${moduleName}Slice.ts`;
  const sliceName = `${moduleName}Slice`;

  const capitalizeFirstModuleName = capitalizeFirstLetter(moduleName);


  //this is for generating slice type name
  const sliceType = `T${capitalizeFirstModuleName}State`;

  // Generate code for module list component
  const fileContent = `
    import { createSlice, PayloadAction } from '@reduxjs/toolkit'
    
    type ${sliceType} =  {
        data: [],
        perPage: number,
        currentPage: number,
        totalPage: number,
        searchTerm: string,
        loading: boolean,
        sortBy: string,
        sortColumn:string,
    }
    
    
    const initial${capitalizeFirstModuleName}State: ${sliceType} = {
        data: [],
        perPage: 10,
        currentPage: 1,
        totalPage: 5,
        searchTerm: "",
        loading: false,
        sortBy: "desc",
        sortColumn:""
    
        
    }
    
    export const ${sliceName} = createSlice({
        name: '${moduleName}',
        initialState:initial${capitalizeFirstModuleName}State,
        reducers: {
            set${capitalizeFirstModuleName}: (state:${sliceType}, { payload }: PayloadAction<[]>) => {
              state.data=payload
             },
            setPerPage: (state:${sliceType}, {payload}: PayloadAction<number>) => {
                state.perPage = payload;
            },
            setCurrentPage: (state:${sliceType}, {payload}: PayloadAction<number>) => { 
                state.currentPage = payload;
            },
            setTotalPage: (state:${sliceType}, {payload}: PayloadAction<number>) => { },
            setSearchTerm: (state:${sliceType}, {payload}: PayloadAction<string>) => { 
                state.searchTerm = payload;
            },
            setSortBy: (state:${sliceType}, {payload}: PayloadAction<string>) => { 
              state.sortBy = payload;
          },
          setSortColumn: (state:${sliceType}, {payload}: PayloadAction<string>) => { 
            state.sortColumn = payload;
            state.sortBy = "desc";
        },
            setLoading: (state:${sliceType}, {payload}: PayloadAction<boolean>) => { 
              state.loading = payload
            },
        },
    })
    
    
    export const { set${capitalizeFirstModuleName}, setPerPage, setCurrentPage, setSortColumn,setSortBy, setTotalPage, setSearchTerm, setLoading } = ${sliceName}.actions
    export default ${sliceName}.reducer
    `;

 
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath);
  }
  // Write code to file
  fs.writeFile(`${dirPath}/${fileName}`, fileContent, (err) => {
    if (err) throw err;
    console.log(`${fileName} generated successfully!`);
  });

};

module.exports = generateTableSlice
