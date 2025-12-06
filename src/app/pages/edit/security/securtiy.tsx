import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import clsx from "clsx";
import { ToastContainer, toast } from "react-toastify";
import { setNewPasswordSchema } from "../../../../utils/validationSchema/setNewPasswordSchema";
import { Toast } from "react-bootstrap";

interface TSecurityProps {
  isEdit?: boolean;
  isLoading: boolean;
  handleSubmit: Function;
  message: string;
  values: any;
  touched: any;
  errors: any;
  getFieldProps: any;
  setFieldValue: any;
}

const Security = ({
  values,
  touched,
  errors,
  getFieldProps,
  setFieldValue,
  isEdit,
  isLoading,
  handleSubmit,
  message,
}: TSecurityProps) => {


  return (
    <>
      <div>
        <div className="w-100 w-md-100 pt-5">
          {/* {message && (
            <div className="mb-10 bg-light-info p-4 rounded">
              <div className="text-info">{message}</div>
            </div>
          )} */}

          {/* begin::Form group */}
          <div className="d-flex flex-column flex-md-row mb-3 w-100">
            <div className="d-flex flex-column flex-md-column w-md-100 w-100 ">
              <label className="form-label fs-6 fw-bolder text-dark required">
                New Password
              </label>
              <input
                type="password"
                placeholder="Password"
                autoComplete="off"
                {...getFieldProps("overview.password")}
                className={clsx("form-control bg-transparent", {
                  "is-invalid": touched?.overview?.password && errors?.overview?.password,
                })}
              />
             {touched?.overview?.password && errors?.overview?.password && (
            <div className="fv-plugins-message-container">
              <div className="fv-help-block">
                <span role="alert">{errors?.overview?.password}</span>
              </div>
            </div>
          )}
            </div>
          </div>
          <div className="d-flex flex-column flex-md-row mb-3 w-100">
            <div className="d-flex flex-column flex-md-column w-md-100 w-100">
              <label className="form-label fs-6 fw-bolder text-dark required">
                Confirm Password
              </label>
              <input
                type="password"
                disabled={isLoading}
                placeholder="Confirm Password"
                autoComplete="off"
                {...getFieldProps("overview.confirmpassword")}
                className={clsx("form-control bg-transparent", {
                  "is-invalid": touched?.overview?.confirmpassword && errors?.overview?.confirmpassword,
                })}
              />
                {touched?.overview?.confirmpassword && errors?.overview?.confirmpassword && (
            <div className="fv-plugins-message-container">
              <div className="fv-help-block">
                <span role="alert">{errors?.overview?.confirmpassword}</span>
              </div>
            </div>
          )}
            </div>
          </div>
          {/* end::Form group */}
        </div>
      </div>
    </>
  );
};

export default Security;
