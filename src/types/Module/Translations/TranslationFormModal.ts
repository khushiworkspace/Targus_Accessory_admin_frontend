export  type TTranslationLanguage = {
  languageName: string;
  languageCode: string;
  languageId:string;
  value: string;
  id: string;
};

export type TTranslation = {
  id: string;
  labelText: string;
  translations?: TTranslationLanguage[];
};

export type TTranslationModalProps = {
  onClose: () => void;
  currentRecord: TTranslation;
};

export type TFormikValues = {
  labelText: string;
  temp: TTranslationLanguage[];
};

