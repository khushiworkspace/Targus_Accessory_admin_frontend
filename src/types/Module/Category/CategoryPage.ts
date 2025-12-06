import { TSubcategory } from "./CategoryFormModal";

export type TRowData = {
    id:string;
    _id:string;
    categoryName: string;
    subcategoryName:string;
    subcategory: TSubcategory[];
    notes?: { id: string; name: string }[];
    createdAt:string;
    createdby:string;
    updatedAt: string;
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
  export type TCategoryActionProps = {
    category: TRowData; 
  }
  