import React, { FC } from "react";
import { Field, ErrorMessage, useFormikContext, FormikProps } from "formik";
import { toAbsoluteUrl } from "../../../_metronic/helpers";
import { ICreateAccount } from "../StepperHelper";
import { Step1Props } from "./step";

const Step3: React.FC<Step1Props> = ({ formik, submitStep }: Step1Props) => {
  // Function to handle radio button selection
  const handleRadioButtonChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    await formik.setFieldValue("monitorType", e.target.value);

    // Call submitStep to move to the next step
    submitStep(formik.values, formik);
  };

  return (
    <div className="w-100">
      <div className="pb-10 pb-lg-12">
        <h2
          className="fw-bolder text-dark d-flex justify-content-center"
          style={{ fontSize: "27px" }}
        >
          What monitor standards are you currently using and considering for
          future roll-outs?
        </h2>
      </div>
      <div className="mb-10 fv-row">
        <div className="row mb-2" data-kt-buttons="true">
          <div className="col">
            <Field
              type="radio"
              className="btn-check"
              name="monitorType"
              value="dispalyPort"
              id="kt_display_port"
              onChange={handleRadioButtonChange}
            />
            <label
              className="btn btn-outline btn-outline-dashed btn-outline-default w-100 p-4"
              htmlFor="kt_display_port"
            >
              <span className="d-flex justify-content-center flex-column w-100">
                <span>
                  <img
                    src={toAbsoluteUrl("/media/misc/display-port.png")}
                    alt="Display Port"
                  />
                </span>
                <span className="text-dark fw-bolder d-block fs-4 mt-5">
                  Display Port(DP)
                </span>
              </span>
            </label>
          </div>

          <div className="col">
            <Field
              type="radio"
              className="btn-check"
              name="monitorType"
              value="HDMI1.1"
              id="kt_HDMI_1.1"
              onChange={handleRadioButtonChange}
            />
            <label
              className="btn btn-outline btn-outline-dashed btn-outline-default w-100 p-4"
              htmlFor="kt_HDMI_1.1"
            >
              <span className="d-flex justify-content-center flex-column w-100">
                <span>
                  <img
                    src={toAbsoluteUrl("/media/misc/HDMI1.1.png")}
                    alt="HDMI 1.1"
                  />
                </span>
                <span className="text-dark fw-bolder d-block fs-4 mt-5">
                  HDMI 1.1
                </span>
              </span>
            </label>
          </div>

          <div className="col">
            <Field
              type="radio"
              className="btn-check"
              name="monitorType"
              value="HDMI2"
              id="kt_HDMI_2"
              onChange={handleRadioButtonChange}
            />
            <label
              className="btn btn-outline btn-outline-dashed btn-outline-default w-100 p-4"
              htmlFor="kt_HDMI_2"
            >
              <span className="d-flex justify-content-center flex-column w-100">
                <span>
                  <img
                    src={toAbsoluteUrl("/media/misc/HDMI2.png")}
                    alt="HDMI 2"
                  />
                </span>
                <span className="text-dark fw-bolder d-block fs-4 mt-5">
                  HDMI 2
                </span>
              </span>
            </label>
          </div>
        </div>
      </div>

      {/* <div className='fv-row mb-10'>
        <label className='form-label required'>Business Name</label>

        <Field name='businessName' className='form-control form-control-lg form-control-solid' />
        <div className='text-danger mt-2'>
          <ErrorMessage name='businessName' />
        </div>
      </div>

      <div className='fv-row mb-10'>
        <label className='d-flex align-items-center form-label'>
          <span className='required'>Shortened Descriptor</span>
        </label>

        <Field
          name='businessDescriptor'
          className='form-control form-control-lg form-control-solid'
        />
        <div className='text-danger mt-2'>
          <ErrorMessage name='businessDescriptor' />
        </div>

        <div className='form-text'>
          Customers will see this shortened version of your statement descriptor
        </div>
      </div>

      <div className='fv-row mb-10'>
        <label className='form-label required'>Corporation Type</label>

        <Field
          as='select'
          name='businessType'
          className='form-select form-select-lg form-select-solid'
        >
          <option></option>
          <option value='1'>S Corporation</option>
          <option value='1'>C Corporation</option>
          <option value='2'>Sole Proprietorship</option>
          <option value='3'>Non-profit</option>
          <option value='4'>Limited Liability</option>
          <option value='5'>General Partnership</option>
        </Field>
        <div className='text-danger mt-2'>
          <ErrorMessage name='businessType' />
        </div>
      </div>

      <div className='fv-row mb-10'>
        <label className='form-label'>Business Description</label>

        <Field
          as='textarea'
          name='businessDescription'
          className='form-control form-control-lg form-control-solid'
          rows={3}
        ></Field>
      </div>

      <div className='fv-row mb-0'>
        <label className='fs-6 fw-bold form-label required'>Contact Email</label>

        <Field name='businessEmail' className='form-control form-control-lg form-control-solid' />
        <div className='text-danger mt-2'>
          <ErrorMessage name='businessEmail' />
        </div>
      </div> */}
    </div>
  );
};

export { Step3 };
