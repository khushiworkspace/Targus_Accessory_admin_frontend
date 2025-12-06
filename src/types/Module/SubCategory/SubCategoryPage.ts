import { TSupportedValue } from "./SubCategoryFormModal";

export type TRowData = {
    id:string;
    _id:string;
    subcategoryImageURL:string;
    subcategoryName:string;
    notes?: { id: string; name: string }[];
    supportedAttributes:TSupportedValue[]
    createdAt:string;
    updatedAt: string;
    data?:any;
  };
  
 export type TColumn = {
    name: string;
    renderHeader: (rows: TRowData[]) => JSX.Element;
    renderCell: (row: TRowData) => JSX.Element;
  };
 export type TDataObjectType = {
    id: string;
  };
 export type ThandleAfterSearchData = {
    data: {
      data: {
        data: [];
        totalCount: number;
      };
    };
  };
  export type TSubCategoryActionProps = {
    subcategory: TRowData; 
  }