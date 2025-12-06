import { FormikErrors, FormikTouched } from "formik";
import { TagBoxItem } from "../../../components/TagBox";
import { ChangeEventHandler } from "react";

export type TSupportedUnit = {
  id: string;
  _id: string;
};
export type TStatusOption = {
  value: string;
  label: string;
};
export type TAttributeFormData = {
  attributeName: string;
  supportedUnits: string[];
  notes: TagBoxItem[];
  status: TStatusOption | string;
  icecatName:string
};

export type TAttributeErrors = FormikErrors<TAttributeFormData>;

export type TAttributeTouched = FormikTouched<TAttributeFormData>;

export type SetFieldValue = <T extends keyof TAttributeFormData>(
  field: T,
  value: TAttributeFormData[T]
) => void;

export type GetFieldProps<T extends keyof TAttributeFormData> = {
  value: TAttributeFormData[T];
  onChange: T extends "supportedUnits"
    ? (value: string[]) => void
    : ChangeEventHandler<HTMLInputElement>;
  onBlur: T extends "supportedUnits"
    ? (event: React.FocusEvent<HTMLInputElement, Element>) => void
    : (event: React.FocusEvent<HTMLInputElement>) => void;
  name: string;
};
export type TAttributeFormProp = {
  errors: TAttributeErrors;
  touched: TAttributeTouched;
  setFieldTouched: (field: string, value?: boolean) => void;
  getFieldProps: <T extends keyof TAttributeFormData>(
    field: T
  ) => GetFieldProps<T>;
  setFieldValue: SetFieldValue;
  values: TAttributeFormData;
  allunits: TSupportedUnit[];
  isloading: boolean;
};
export type TAttributeConfig = {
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
