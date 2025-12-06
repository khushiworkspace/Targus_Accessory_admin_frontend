

export interface TGetUsersModel {
  status:boolean,
  message:string,
  id?:number
  data:object,
  errors:object
  api_token?: string
  refreshToken?: string
  }
  