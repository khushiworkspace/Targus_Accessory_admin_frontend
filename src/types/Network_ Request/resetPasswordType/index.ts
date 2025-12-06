export interface TResetPasswordModel {
    message:string,
    status:boolean,   
    data:object,
    error?:object
    api_token?: string
   
  }