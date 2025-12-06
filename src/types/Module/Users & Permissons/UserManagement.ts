export type TRowData = {
    id:any;
    overview: {
        firstName: string;
        lastName: string;
        email: string;
        status: string;
      };
      lastLoginDate?: string;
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
  export type TUserTableActionProps = {
    person: TRowData; 
  }