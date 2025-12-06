# Permission Utility Functions
This is a set of utility functions to check if a user has access to specific modules or activities within those modules. It uses a JSON file (permission.json) to define the available modules and activities, and the user's permissions are passed as an array to the functions.

# Functions

## isAccessible
This function checks if the user has access to a specified module.

```bash
isAccessible(moduleName: string, permissions: TUserPermissions): boolean
moduleName: the name of the module to check for access
permissions: an array of user permissions to check against
Returns true if the user has access to the module, false otherwise.
```


## can
This function checks if the user has access to a specified activity within a module.


can(moduleName: string, activity: string, permissions: TUserPermissions): boolean
moduleName: the name of the module to check for access
activity: the name of the activity to check for access
permissions: an array of user permissions to check against
Returns true if the user has access to the activity, false otherwise.


## getCurrentModule
This function checks if the user has access to a specified activity within a module.
can(loation: string): 
Returns current module if it exist in all modules

## Usage
To use these functions, import them into your code and pass in the necessary parameters. For example:

```bash
import { isAccessible, can } from "./path/to/permissionUtils";
import { myUserPermissions } from "./path/to/userPermissions";

// Check if the user has access to a module
const hasAccess = isAccessible("myModule", myUserPermissions);

// Check if the user has access to an activity within a module
const canDoActivity = can("myModule", "myActivity", myUserPermissions);

// Check if the currentmodule exist in all modules and return the module if it exist
const module = getCurrentModule(location.pathname);

```