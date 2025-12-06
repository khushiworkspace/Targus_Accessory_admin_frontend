import { TagBoxItem } from "../../../components/TagBox";
import { TStatusOption } from "./Unit";

export type TRowData = {
  id:string;
  name: string;
  regions: string[];
  supportedValues:TagBoxItem[];
  status: TStatusOption | string;
  unitType:string;
  symbol:string;
  updatedAt: string;
  createdAt: string;
  data?:any;
  createdBy: {
    overview: {
      email: string;
    };
  }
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
  export type TUnitProps = {
    unit: TRowData; 
  }