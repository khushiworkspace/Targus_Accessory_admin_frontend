export type TRowData ={
    id: string;
    labelText: string;
    createdAt: string; 
    updatedAt: string; 
}
  
  
export type TColumn = {
    name: string;
    renderHeader: () => JSX.Element;
    renderCell: (translation: TRowData) => JSX.Element;
  };
  
 
 export type ThandleAfterSearchData = {
    data: {
      data: {
        data: [];
        totalCount: number;
      };
    };
  };
  
  
  export type TTranslationActionProp = {
    translation: TRowData;
}
  