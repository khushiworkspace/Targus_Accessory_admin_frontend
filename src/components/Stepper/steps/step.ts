import { FormikProps } from "formik";
import { ICreateAccount } from "../StepperHelper";

export type Step1Props = {
    formik: FormikProps<ICreateAccount>;
    submitStep: any;
    isLoading:boolean;
  };