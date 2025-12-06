import { FormikErrors, FormikTouched } from "formik";
import { TagBoxItem } from "../../../components/TagBox";
import { ChangeEventHandler } from "react";
import { TabContainer } from "react-bootstrap";
import { number } from "yup";

export type TLanguage = {
  id: string;
  _id: string;
  languageName: string;
};

export type TStatusOption = {
  value: string;
  label: string;
};

export type TCoordinates = {
  latitude:string;
  longitude:string
}


export type TMapCoordinates = {
  latitude:string | number;
  longitude:string| number;

}

export type TMarkerCoordinates = {
  latitude: number;
  longitude:number;

}

export type TRegionFormData = {
  _id?: any;
  id?: string;
  regionName: string;
  notes: TagBoxItem[];
  language: string[];
  regionUrl: string;
  status: TStatusOption | string;
  shopify_shop: any;
  shopify_api_access_token: any;
  isImport: boolean;
  importConfig?: any;
  coordinates:TCoordinates[]
  contactUsNumber?: string
  contactUsNumberNZ?: string,
  isNeutral?:boolean,
  regionalContacts?:TagBoxItem[]
};
export type TRegionErrors = FormikErrors<TRegionFormData>;

export type TRegionTouched = FormikTouched<TRegionFormData>;

export type SetFieldValue = <T extends keyof TRegionFormData>(
  field: T,
  value: TRegionFormData[T]
) => void;

export type GetFieldProps<T extends keyof TRegionFormData> = {
  value: TRegionFormData[T];
  onChange: T extends "language"
    ? (value: string[]) => void
    : ChangeEventHandler<HTMLInputElement>;
  onBlur: T extends "language"
    ? (event: React.FocusEvent<HTMLInputElement, Element>) => void
    : (event: React.FocusEvent<HTMLInputElement>) => void;
  name: string;
};

export type TRegionProp = {
  errors: TRegionErrors;
  touched: TRegionTouched;
  setFieldTouched: (field: string, value?: boolean) => void;
  setFieldValue: SetFieldValue;
  getFieldProps: <T extends keyof TRegionFormData>(
    field: T
  ) => GetFieldProps<T>;
  values: TRegionFormData;
  alllanguage: TLanguage[];
  isloading: boolean;
  isEdit?:boolean
};

export type TRegionConfig = {
  handleGet?: (url: string) => void;
  handleReset?: () => void;
  fields?: any;
  loading?: boolean;
  mounted?: boolean;
  handleAdd?: (url: string, id: number) => void;
  handleEdit?: (url: string, id: number) => void;
  mountedChange?: () => void;
  loadingMessage?: string;
  handleChange?: () => void;
  error?: boolean;
  errorComponent?: JSX.Element;
  isEdit?: boolean;
};