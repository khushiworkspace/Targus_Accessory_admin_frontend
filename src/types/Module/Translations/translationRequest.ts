import { TTranslationLanguage } from "./TranslationFormModal";

export type TGetSingleLanguageTranslationPayload = {
    labelText: string;
    allLanguages: {
      languageName: string;
      languageCode: string;
      _id: string;
    }[];
  };
  export type TGetSingleTranslationByGooglePayload = {
    labelText: string;
    allLanguages: TTranslationLanguage[];
  };
  export type TSaveTranslationPayload = {
    id: string;
    labelText: string;
    translations: TTranslationLanguage[];
  };
  export type TAddTranslationPayload = {
    id?: string;
    labelText: string;
    temp: TTranslationLanguage[];
  };
