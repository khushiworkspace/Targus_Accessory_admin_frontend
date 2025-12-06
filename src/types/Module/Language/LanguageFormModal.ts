export type TAddLanguageModalProps = {
    onClose?: () => void;
    currentRecord: {
        languageName: string;
        languageCode: string;
        languageNativeName: string;
      };
};

export type TGoogleLanguage = {
    id: string;
    languageName: string;
    languageCode: string;
    isSelected: boolean;
    index:number;
    code:string;
};
export type TFormikValues = TGoogleLanguage[];