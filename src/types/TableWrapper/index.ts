import { Url } from "url"


export type TTableWrappperProps = {
   config:TConfig
 
}


export type TConfig = {
     url : string
     handleGet?:(url:string)=>void
     handleReset?:() => void
     loading?:boolean
     mounted?:boolean
     errorComponent:JSX.Element
     handleDelete?:(url:string,id:number)=>void
     handleEdit?:(url:string,id:number)=>void
     mountedChange?:()=>void
     currentPage:number
     handlePageChange:(count:number)=>void
     perPage:number
     rows:any
     columns:any
     totalpage:number
     handlePerPageChange:(count:number)=>void
     handleSearch:(query:string)=>void
     searchParams:string
     searchComponent?:JSX.Element
     error?:boolean
     loadingMessage?:string
     showPagination:boolean
     showSearch:boolean
     showPerPage:boolean
     
     
   
 }

