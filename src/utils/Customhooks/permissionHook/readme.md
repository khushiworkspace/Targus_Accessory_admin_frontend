 # usePermissions hook
This is a custom hook that provides access to the permissions and authorization methods defined in the PermissionContext context. It allows you to check the user's access to a module or a module's activity and send access requests if necessary.

 
## Usage
To use the usePermissions hook, simply import it into your component and call it. This will return an object with the following properties:

### currentModule: An object that contains information about the current module.
### isAllowed: A boolean value that indicates whether the current user is allowed to access the current module.
### hasAccess(moduleName: string): A function that checks whether the current user has access to the given module name.
### hasAccessTo(moduleName: string, activity: string): A function that checks whether the current user has access to the given module and activity.
### requestAccess(moduleName: string): A function that sends a grand access request for the given module name.
### requestAccessTo(moduleName: string, activityName: string): A function that sends an access request for the given module and activity.

```bash
import { usePermissions } from "../../hooks/usePermissions";

const MyComponent = () => {
  const { currentModule, isAllowed, hasAccess, hasAccessTo, requestAccess, requestAccessTo } = usePermissions();

  // ...
}
```

## Dependencies
This hook relies on the PermissionContext context, which should be defined at a higher level in your React component tree.