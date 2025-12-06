export type TRowData = {
  address:string;
  country: string;
  createdAt: string;
  email: string;
  updatedAt: string;
  data?: any;
  _id: any;
};

export type TTableAction ={
    id:string
  }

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

export type TLeadAction = {
  lead: TRowData
}