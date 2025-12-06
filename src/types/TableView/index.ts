import { TPaginationData } from "../Pagination";
import { TActiveInActiveFilterProps } from "../Filters/ActiveInActiveFilter";
import { ReactNode } from "react";

export type TRow = any;


export type TTableColumn = {
    name: string,
    renderCell?: React.FC<any>
    renderHeader?: React.FC<any>
    className?: string
    onClick?: Function
    cellClass?: string

}
export type TTableProps = {
    data?: any;
    rows: TRow;
    columns: TTableColumn[];
    showPagination?: boolean;
    showSearch?: boolean;
    showPerPage?: boolean;
    paginationData?: TPaginationData;
    showFilter?: boolean;
    filters?:ReactNode;
    onPageChange?: Function;
    onSearch?:Function;
    onPerPageChange?:Function
    handleSearchParams?:Function;
    isLoading?:boolean;
    isMounted?:boolean;
    loadingMessage?:string
    searchComponent?:JSX.Element
    searchPlaceholder?: string;
    searchLoading?:boolean;
    searchWidth?:string;
    cardHeaderStyle?:string;
    showSearchButton?: boolean;
    selectedRows?: string[];
    onExport?: () => void;
    searchValue?: string,
    
}
export type TTableBodyProps = {
    rows: TRow;
    columns: any;
    isSearching?:boolean
    isMounted?:boolean
    searchComponent?:JSX.Element
    searchLoading?:boolean;
}
export type TTableHeaderProps = {
    columns: any;
}
export type TTableRowProps = {
    columns: any;
    row: TRow;
}