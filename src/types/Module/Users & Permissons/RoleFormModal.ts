export type TAddRoleModalProps = {
    onClose?: () => void;
    isEdit?: boolean;
    currentUserId?: string;
  };
  export type TActivity = {
    activityName: string;
    activityFunction: string;
    isSelected: boolean;
  };
  
  export type TModule = {
    moduleName: string;
    moduleUrl: string;
    moduleActivities: TActivity[];
  };
  
  export type TRolePermissions = {
    roleName: string;
    permissions: TModule[];
  };
  