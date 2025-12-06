# Permission Provider
The PermissionProvider component is a React component that provides permission-related functionality to its child components using a context. It provides information about the current module, whether the user is allowed to access the module, and whether the user has access to a specific activity within the module.

## Usage
To use the PermissionProvider, wrap your components that require permission-based functionality with the PermissionProvider. This allows your components to use the permission-related context values provided by the PermissionProvider.

```bash
import { PermissionProvider } from './PermissionProvider';

function App() {
  return (
    <PermissionProvider>
      <MyComponent />
    </PermissionProvider>
  );
}
```

## PermissionContext
The PermissionContext object provides the following properties:

### currentModule
A reference to the current module being accessed by the user. The current module is determined based on the current route, as defined in the modules JSON file.

 ### isAllowed
A boolean value indicating whether the user is allowed to access the current module. This is determined based on the user's permissions and the permissions required by the current module.

### hasAccess(moduleName: string)
A function that takes a moduleName argument and returns a boolean value indicating whether the user has access to the specified module.

### hasAccessTo(moduleName: string, activity: string)
A function that takes moduleName and activity arguments and returns a boolean value indicating whether the user has access to the specified activity within the specified module.

### requestAccess(moduleName: string)
A function that sends a grand access request for the specified module.

### requestAccessTo(moduleName: string, activityName: string)
A function that sends an access request for the specified activity within the specified module.

### Props
The PermissionProvider component accepts the following props:

### fallback
A boolean value indicating whether to show a fallback component if the user is not allowed to access the current module. If true, a PemissionDenied component will be shown, allowing the user to request access. If false, no fallback component will be shown. The default value is true.

### children
The child components to be wrapped by the PermissionProvider.