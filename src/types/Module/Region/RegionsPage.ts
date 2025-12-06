export type TRowData = {
    id:string;
    regionName: string;
    regionUrl: string;
    notes?: { id: string; name: string }[];
    language?: { id: string; languageName: string }[];
    status: string;
    updatedAt: string;
    isDefault: boolean
    data?: any;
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
  export type TRegionProps = {
    region: TRowData; 
  }