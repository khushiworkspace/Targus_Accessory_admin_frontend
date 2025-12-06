import { FormikErrors, FormikTouched } from "formik";
import { TFormValues, TSubcategory } from "./CategoryFormModal";

export type TCategoryErrors = FormikErrors<TFormValues>;
export type TCategoryTouched = FormikTouched<TFormValues>;

export type SetFieldValue = <T extends keyof TFormValues>(
  field: T,
  value: TFormValues[T]
) => void;

export type GetFieldProps<T extends keyof TFormValues> = {
  value: TFormValues[T];
  onChange: T extends "subcategory"
    ? (value: string[]) => void
    : React.ChangeEventHandler<HTMLInputElement>;
  onBlur: T extends "subcategory"
    ? (event: React.FocusEvent<HTMLInputElement, Element>) => void
    : (event: React.FocusEvent<HTMLInputElement>) => void;
  name: string;
};

  
export type TCategoryFormProp = {
  errors:TCategoryErrors;
  touched: TCategoryTouched;
  isEdit: boolean;
  isloading: boolean;
  isSubmitting: boolean;
  getFieldProps: <T extends keyof TFormValues>(field: T) => GetFieldProps<T>;
  setFieldValue: SetFieldValue;
  values: TFormValues;
  setFieldTouched: (field: string, isTouched?: boolean) => void;
  allSubCategories: TSubcategory[];
};
