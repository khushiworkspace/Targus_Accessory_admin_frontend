export type TTranslationItem = {
  id: string;
  languageCode: string;
  languageName: string;
  languageId:string;
  value: string;
};
export type FieldProps<T> = {
  value: T;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur: (e: React.FocusEvent<HTMLInputElement>) => void;
  name: string;
};
export type TTranslationFormProp = {
  errors: {
    labelText?: string;
    langEnglish?: string;
  };
  isSubmitting: boolean;
  touched: {
    labelText?: boolean;
    langEnglish?: boolean;
  };
  getFieldProps: (field: string) => FieldProps<string>;
  values: {
    labelText: string;
    temp: TTranslationItem[];
  };
  handleChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  handleAuto: () => void;
  autoloading: boolean;
  handleSingleLangaugeTranslations: (
    index: number,
    translation: TTranslationItem
  ) => void;
  singleAutoLoading: boolean;
};
