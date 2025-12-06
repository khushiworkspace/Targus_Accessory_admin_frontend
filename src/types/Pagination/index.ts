export type TPaginationData = { 
    currentPage: number, 
    totalPage: number, 
    perPage: number,
   totalCount?: any;
};
export type TPaginationProps = {
    currentPage: number;
    totalPage: number;
    onPageChange: Function;
}
export type TPaginationButtonProps = {
    children?: React.ReactNode;
    onClick?: () => void;
    disabled?: boolean;
}
