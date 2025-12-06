export type TRowData ={
    id: string;
    languageName: string;
    languageCode: string;
    languageNativeName: string;
    status: string;
    createdAt: string; 
    updatedAt: string; 
}
  
  
  export type TColumn ={
    name: string;
    renderHeader: () => JSX.Element;
    renderCell: (language: TRowData) => JSX.Element;
  }
  
 
 export type ThandleAfterSearchData = {
    data: {
      data: {
        data: [];
        totalCount: number;
      };
    };
  };
  
  
  export type TLanguageActionProp = {
    language: TRowData;
}
  