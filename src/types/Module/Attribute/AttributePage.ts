export type TRowData = {
    id:string;
    attributeName: string;
    notes?: { id: string; name: string }[];
    supportedUnits?: { id: string; name: string }[];
    status: string;
    createdAt: string;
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
  export type TAttributeProps = {
    attribute: TRowData; 
  }