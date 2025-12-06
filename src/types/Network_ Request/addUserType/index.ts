
export interface TAddUserModel{
    message:string,
    status:boolean,   
    data?:object,
    errors?:object
    api_token?: string
   
  }