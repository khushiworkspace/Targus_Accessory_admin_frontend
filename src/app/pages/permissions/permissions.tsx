import { useFormik } from "formik";
import * as Yup from "yup";
import { useState } from "react";
import { Navigate, Route } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import Checkbox from "../../../components/Checkbox";

const validationSchema = Yup.object({
  labels: Yup.array().of(
    Yup.object({
      name: Yup.string(),
      add: Yup.boolean(),
      edit: Yup.boolean(),
      delete: Yup.boolean(),
    })
  ),
});

interface PermissionProps {
  values: any[];
  isEdit?: boolean;
  isLoading: boolean;
  handleSubmit: Function;
  message: string;
  handleChange:any;
  handleBlur:any
}




const PermissionTab = ({
  isEdit,
  values,
  handleSubmit,
  message,
  handleBlur,
  handleChange
}: PermissionProps) => {

  return (
    <div
      className="d-flex flex-column flex-md-row flex-md-wrap w-100 w-md-100 pt-5"
    
    >
      {values.map((label, index) => {
       const addPermission = `permissions[${index}].add`
       const editPermission = `permissions[${index}].edit`
       const deletePermission = `permissions[${index}].delete`
       const viewPermission = `permissions[${index}].view`
        return (
          <div
            className="d-flex flex-column flex-md-column w-md-50 w-100"
            key={index}
          >
            <div>
              <div>
                <h3 className="form-label fs-6 fw-bolder text-dark mb-5">
                  {`${label.modulename}`}
                </h3>
           
              </div>
              <div className="d-flex card-body flex-column ms-4">
                {label.addLabel && (
                  <div className="d-flex flex-row mb-3">
                    <label className="form-check form-check-custom form-check-solid form-label fs-7 cursor-pointer">
                      <input
                        className="form-check-input me-3"
                        type="checkbox"
                        name={addPermission}
                        checked={label.add}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />
                      {label.addLabel}
                    </label>
                  </div>
                )}

                {label.editLabel && (
                  <div className="d-flex flex-row mb-3">
                    <label className="form-check form-check-custom form-check-solid form-label fs-7 cursor-pointer">
                      <input
                        className="form-check-input me-3"
                        type="checkbox"
                        name={editPermission}
                        checked={label.edit}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />
                      {label.editLabel}
                    </label>
                  </div>
                )}
                {label.deleteLabel && (
                  <div className="d-flex flex-row mb-3">
                    <label className="form-check form-check-custom form-check-solid form-label fs-7 cursor-pointer">
                      <input
                        className="form-check-input me-3"
                        type="checkbox"
                        name={deletePermission}
                        checked={label.delete}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      />
                      {label.deleteLabel}
                    </label>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
     
    </div>
  );
};

export default PermissionTab;
