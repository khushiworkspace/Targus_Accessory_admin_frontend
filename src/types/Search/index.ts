export type TSearchProps = {
    value?:string;
    placeholder:string;
    searchWidth?: string;
    handleSearchParams?:(...args:any)=> any;
    showSearchButton?: boolean;
}