import { FormikErrors, FormikTouched } from "formik";
import { TagBoxItem } from "../../../components/TagBox";
import { ChangeEventHandler } from "react";

export type TRegions = {
  id: string;
  _id: string;
};

export type TStatusOption = {
  value: string;
  label: string;
};

export type TUnitFormData = {
  id?: string;
  name: string;
  regions: string[];
  supportedValues: TagBoxItem[];
  status: TStatusOption | string;
  unitType: string;
  symbol: string;
};
export type TPayloadSubmit = {
  id?: string;
  name: string;
  regions: string[];
  supportedValues: { value: string }[];
  status: TStatusOption | string;
  unitType: string;
  symbol: string;
};
export type TUserData = {
  id?: string;
  name: string;
  regions: string[];
  supportedValues: { value: string; id: string }[];
  status: { value: string; label: string };
  unitType: string;
  symbol: string;
};
export type TUnitErrors = FormikErrors<TUnitFormData>;

export type TUnitTouched = FormikTouched<TUnitFormData>;

export type SetFieldValue = <T extends keyof TUnitFormData>(
  field: T,
  value: TUnitFormData[T]
) => void;

export type GetFieldProps<T extends keyof TUnitFormData> = {
  value: TUnitFormData[T];
  onChange: T extends "regions"
    ? (value: string[]) => void
    : ChangeEventHandler<HTMLInputElement>;
  onBlur: T extends "regions"
    ? (event: React.FocusEvent<HTMLInputElement, Element>) => void
    : (event: React.FocusEvent<HTMLInputElement>) => void;
  name: string;
};

export type TUnitProp = {
  errors: TUnitErrors;
  touched: TUnitTouched;
  setFieldTouched: (field: string, value?: boolean) => void;
  setFieldValue: SetFieldValue;
  getFieldProps: <T extends keyof TUnitFormData>(field: T) => GetFieldProps<T>;
  values: TUnitFormData;
  activeRegions: TRegions[];
  predefinedUnit: TselectedOptionType[];
  isloading: boolean;
};

export type TUnitConfig = {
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
export type TselectedOptionType = {
  name: string;
  symbol: string;
  unitType: string;
};


