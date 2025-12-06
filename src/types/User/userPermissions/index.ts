// export interface UserPermission {
//     name:string,
//     view:boolean,
//     add:boolean
  
//   }
  
  
//   export type TUserPermissions = string[];

export type TUserPermissions = Array<{
  moduleName: string;
  moduleUrl: string;
  moduleActivities: Array<{
    activityName: string;
    activityFunction: string;
    isSelected: boolean;
  }>;
}>;