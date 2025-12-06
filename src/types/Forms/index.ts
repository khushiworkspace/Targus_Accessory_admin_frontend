export type TConfig = {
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