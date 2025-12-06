import React, { FC } from "react";
import { Field, ErrorMessage, useFormikContext, FormikProps } from "formik";
import { KTSVG, toAbsoluteUrl } from "../../../_metronic/helpers";
import { ICreateAccount } from "../StepperHelper";
import { Step1Props } from "./step";

const Step2: React.FC<Step1Props> = ({ formik, submitStep }: Step1Props) => {
  // Function to handle radio button selection
  const handleRadioButtonChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    await formik.setFieldValue("deviceType", e.target.value);

    // Call submitStep to move to the next step
    submitStep(formik.values, formik);
  };

  return (
    <div className="w-100">
      <div className="pb-10 pb-lg-15">
        <h2
          className="fw-bolder text-dark d-flex justify-content-center"
          style={{ fontSize: "27px" }}
        >
          What devices are you currently using and considering for future
          roll-outs?
        </h2>
      </div>

      <div className="mb-10 fv-row">
        <div className="row mb-2" data-kt-buttons="true">
          <div className="col">
            <Field
              type="radio"
              className="btn-check"
              name="deviceType"
              value="USB 3.0"
              id="kt_USB_3.0"
              onChange={handleRadioButtonChange}
            />
            <label
              className="btn btn-outline btn-outline-dashed btn-outline-default w-100 p-4"
              htmlFor="kt_USB_3.0"
            >
              <span className="d-flex justify-content-center flex-column w-100">
                <span>
                  <img
                    src={toAbsoluteUrl("/media/misc/USB 3.0.png")}
                    alt="USB 3.0"
                  />
                </span>
                <span className="text-dark fw-bolder d-block fs-4 mt-5">
                  USB 3.0
                </span>
              </span>
            </label>
          </div>

          <div className="col">
            <Field
              type="radio"
              className="btn-check"
              name="deviceType"
              value="USB-C"
              id="kt_USB_C"
              onChange={handleRadioButtonChange}  
            />
            <label
              className="btn btn-outline btn-outline-dashed btn-outline-default w-100 p-4"
              htmlFor="kt_USB_C"
            >
              <span className="d-flex justify-content-center flex-column w-100">
                <span>
                  <img
                    src={toAbsoluteUrl("/media/misc/USB-C.png")}
                    alt="USB-C"
                  />
                </span>
                <span className="text-dark fw-bolder d-block fs-4 mt-5">
                  USB-C
                </span>
              </span>
            </label>
          </div>

          <div className="col">
            <Field
              type="radio"
              className="btn-check"
              name="deviceType"
              value="thunderbolt"
              id="kt_thunderbolt"
              onChange={handleRadioButtonChange}
            />
            <label
              className="btn btn-outline btn-outline-dashed btn-outline-default w-100 p-4"
              htmlFor="kt_thunderbolt"
            >
              <span className="d-flex justify-content-center flex-column w-100">
                <span>
                  <img
                    src={toAbsoluteUrl("/media/misc/thunderbolt.png")}
                    alt="Thunderbolt"
                  />
                </span>
                <span className="text-dark fw-bolder d-block fs-4 mt-5">
                  Thunderbolt
                </span>
              </span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export { Step2 };
