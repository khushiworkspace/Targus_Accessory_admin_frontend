import { FormikErrors, FormikTouched } from "formik";
import { TSubCategoryFormData } from "./SubCategoryFormModal";

export type TSubCategoryErrors = FormikErrors<TSubCategoryFormData>;
export type TSubCategoryTouched = FormikTouched<TSubCategoryFormData>;

export type SetFieldValue = <T extends keyof TSubCategoryFormData>(
  field: T,
  value: TSubCategoryFormData[T]
) => void;

export type GetFieldProps<T extends keyof TSubCategoryFormData> = {
  value: TSubCategoryFormData[T];
  onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onBlur: (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement, Element>) => void;
  name: string;
};

export type TSubCategoryFormProp = {
  errors: TSubCategoryErrors;
  touched: TSubCategoryTouched;
  isEdit: boolean;
  isloading: boolean;
  isSubmitting: boolean;
  getFieldProps: <T extends keyof TSubCategoryFormData>(
    field: T
  ) => GetFieldProps<T>;
  setFieldValue: SetFieldValue;
  values: TSubCategoryFormData;
  setFieldTouched: (field: string, isTouched?: boolean) => void;
  allAttributes: string[];
};
export type TSubcategoryImage = {
  subcategoryImageURL: string;
};
