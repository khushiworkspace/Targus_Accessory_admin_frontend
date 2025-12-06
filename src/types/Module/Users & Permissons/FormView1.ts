export type TUserConfig = {
  url : string
  handleGet?:(url:string)=>void
  handleReset?:() => void
  fields?:any
  loading?:boolean
  mounted?:boolean
  handleAdd?:(url:string,id:number)=>void
  handleEdit?:(url:string,id:number)=>void
  mountedChange?:()=>void
  loadingMessage?:string
  handleChange?:()=>void
  error?:boolean
  errorComponent?:JSX.Element
  isEdit?:boolean
}
export type TModulePermission = {
  modulename: string;
  modulevalue: string;
  add: boolean;
  addLabel: string;
  edit: boolean;
  editLabel: string;
  delete: boolean;
  deleteLabel: string;
};

export  type TRoleOption = {
  label: string;
  value: string;
  id?: string;
};

export  type TDepartmentOption = {
  value: string;
  label: string;
};

export  type TInitialValuesState = {
  overview: {
    firstName: string;
    lastName: string;
    email: string;
    department: TDepartmentOption;
    contact?: string;
    password: string;
    confirmpassword: string;
    region:string[];
    isUserForRetailer:boolean;
    retailerForThisUser: string;
    role: TRoleOption;
  };
  permissions: TModulePermission[];
};
export  type TRoleData = {
  roleName: string;
  _id: string; 
};

export  type TUserPayload = {
  overview: {
    firstName: string;
    lastName: string;
    email: string;
    department: string; 
    contact?: string;
    role: string; 
 };
  permissions: TModulePermission[];
};

