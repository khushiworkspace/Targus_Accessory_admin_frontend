export type TLanguageItem = {
    id: string;
    languageName: string;
    languageCode: string;
    isSelected: boolean;
    index:number;
    code:string;
}
  
  export type TLanguageForm1Props = {
    values: TLanguageItem[]; 
    isSubmitting: boolean; 
    isLoadingLanguages: boolean; 
    handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void; 
  }