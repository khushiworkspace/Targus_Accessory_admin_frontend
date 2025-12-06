

export interface TPasswordForgotModel{
    message:string,
    status:boolean,   
    data?:object,
    error?:object
    api_token?: string
   
  }