import React, { FC } from "react";
import { Field, ErrorMessage, useFormikContext, FormikProps } from "formik";
import { KTSVG, toAbsoluteUrl } from "../../../_metronic/helpers";
import { ICreateAccount } from "../StepperHelper";
import { Step1Props } from "./step";


const Step4: React.FC<Step1Props> = ({ formik, submitStep }: Step1Props) => {
  

  // Function to handle radio button selection
  const handleRadioButtonChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    await formik.setFieldValue("affirmation", e.target.value);

    // Call submitStep to move to the next step
    submitStep(formik.values, formik);
  };
  return (
    <div className="w-100">
      <div className="pb-10 pb-lg-15">
        <h2 className="fw-bolder text-dark d-flex justify-content-center" style={{ fontSize: "27px" }}>
          How important is 8K resolution for you in the near future?
        </h2>
      </div>

      <div className="row mb-2" data-kt-buttons="true">
        <div className="col">
          <Field
            type="radio"
            className="btn-check"
            name="affirmation"
            value="yes"
            id="kt_yes"
            onChange={handleRadioButtonChange}
          />
          <label
            className="btn btn-outline btn-outline-dashed btn-outline-default w-100 p-4"
            htmlFor="kt_yes"
          >
            <span className="d-flex justify-content-center flex-column w-100">
              <span>
                <img src={toAbsoluteUrl("/media/misc/Yes.png")} alt="Yes" />
              </span>
              <span className="text-dark fw-bolder d-block fs-4 mt-5">Yes</span>
            </span>
          </label>
        </div>

        <div className="col">
          <Field
            type="radio"
            className="btn-check"
            name="affirmation"
            value="no"
            id="kt_no"
            onChange={handleRadioButtonChange}
          />
          <label
            className="btn btn-outline btn-outline-dashed btn-outline-default w-100 p-4"
            htmlFor="kt_no"
          >
            <span className="d-flex justify-content-center flex-column w-100">
              <span>
                <img src={toAbsoluteUrl("/media/misc/NO.png")} alt="No" />
              </span>
              <span className="text-dark fw-bolder d-block fs-4 mt-5">No</span>
            </span>
          </label>
        </div>
      </div>
    </div>
  );
};

export { Step4 };
