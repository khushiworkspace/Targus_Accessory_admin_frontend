// Require the built-in 'fs' module for working with the file system
const fs = require("fs");

// Require  a function for capitalizing the first letter of a string
const capitalizeFirstLetter = require("../utils/capitalizeFirstLetter")


// Define an asynchronous function for generating a table action component
 function generateTableAction(moduleName) {
  // Capitalize the first letter of the module name
  moduleName = capitalizeFirstLetter(moduleName);

  // Define the file name as the module name with 'TableAction.tsx' appended
  const fileName = `${moduleName}TableAction.tsx`;

  // Define the component name as the module name with 'TableAction' appended
  const componentName = `${moduleName}TableAction`;


  const dirPath  =  `./src/generatedTableActions`

  // Define the contents of the generated file as a template string
  const fileContent = `
  import React,{useCallback,useState} from 'react';
  import axios from 'axios';
  import { useDelete } from '../customHooks/useDelete/useDelete';
  import  useEdit  from '../customHooks/useEdit/useEdit';
  import ConfirmationPrompt from '../components/ConfirmationPrompt';
  import { toast } from 'react-toastify';
  import { ActionCells } from '../components/ActionCells';
  import { MODULE_DELETE_URL } from '../app/request/userRequest';
  import { TModuleDelete } from '../types/Network_ Request/moduleWiseApiType/deleteApi';
  import { TTableAction } from '../types/TableActions';
  import PermissionPrompt from "../components/PermissionPrompt";
  import { usePermissions } from '../utils/Customhooks/permissionHook/usePermissionHook';


  const moduleName="${moduleName}";

  const deleteRecordRequest=(payload:string)=> {
    //TODO : make it delete when go live
    return axios.get<TModuleDelete>(
      MODULE_DELETE_URL,
    );
  }


  const ${componentName} = ({id}:TTableAction) => {
    const { doEdit } = useEdit(moduleName);
    const [showPermissionPrompt, setShowPermissionPrompt] =
    useState<boolean>(false);
    const handleAfterDelete=useCallback((flag:boolean,response:any)=>{
      if(flag) {
        toast.success("record deleted")
        // do whatever you want with response
      }
      else{
        toast.error ("error")
      }
    },[])
  const {
    canDo,
    currentActivity,
  } = usePermissions();

    const { onDelete,deleteRecord,showPrompt,onCancel} = useDelete(deleteRecordRequest,true,handleAfterDelete);
    const actions = ["Edit", "Delete"];



    const handleCancel = useCallback(() => {
      const fn = () => {
        setShowPermissionPrompt(false);
      };
      fn();
    }, []);

    const handleSelect = useCallback(
      (selectedAction: string) => {
        switch (selectedAction) {
          case "Edit":
            // if (canDo(moduleName, "Edit")) {
              doEdit(id);
            // } else {
            //   setShowPermissionPrompt(true);
            // }
            break;
          case "Delete":
            // if (canDo(moduleName, "Delete")) {
              onDelete(id);
            // } else {
            //   setShowPermissionPrompt(true);
            // }
            break;
          default:
            break;
        }
      },
      [canDo, doEdit, id, onDelete]
    );
    return (
    <>
    {showPermissionPrompt && (
      <PermissionPrompt
        title={"Access Denied"}
        image="/media/auth/permission-error-light.svg"
        message={currentActivity ? currentActivity:''}
        onCancel={handleCancel}
        moduleName={moduleName}
      />
    )}
     {showPrompt && <ConfirmationPrompt title={"Delete Record"} message={"Are you sure to delete this record?"} onConfirm={deleteRecord} onCancel={onCancel}/>}      
     <ActionCells actions={actions} onSelect={handleSelect} />
    </>
  );
}; 
    export default ${componentName};
  `;


  if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath);
  }

  // Write the generated file to the './src/generatedTableAction/' directory
  fs.writeFile(`${dirPath}/${fileName}`, fileContent, (err) => {
    if (err) throw err; // If an error occurs, throw an exception
    console.log(`${fileName} has been created!`); // Otherwise, log a success message to the console
  });
}


// Export the 'generateTableAction' function for use in other modules
module.exports = generateTableAction;



