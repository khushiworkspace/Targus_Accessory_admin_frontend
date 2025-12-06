
export type TPermissionContextProps = {
  currentModule: object | undefined;
  isAllowed: boolean | undefined;
  hasAccess: (moduleName: string) => boolean | undefined;
  hasAccessTo: (moduleName: string, activity: string) => boolean | undefined;
  requestAccess: (module:object) => void | undefined;
  canDo:(moduleName:string,activity:string) => boolean | undefined;
  currentActivity:string|undefined;

};