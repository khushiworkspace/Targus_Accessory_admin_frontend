// import { Modal } from "react-bootstrap";
// import { KTSVG } from "../../../_metronic/helpers";
// import { useFormik } from "formik";
// import { languageValidationSchema } from "../../validations/languageValidationSchema";
// import { saveLanguage } from "../../request/languageRequest";
// import { toast } from "react-toastify";
// import { useState } from "react";
// import UnitForm, { TUnit } from "./UnitForm";

// type TAddUnitModalProps = {
//   onClose?: () => void;
//   currentRecord: any;
// };

// const UnitFormModal = ({ onClose, currentRecord }: TAddUnitModalProps) => {
//   const [loading, setLoading] = useState(false);
//   let title = currentRecord && currentRecord.id > 0 ? "Edit" : "Add";
//   const formik = useFormik<TUnit>({
//     initialValues: currentRecord,
//     validationSchema: languageValidationSchema,

//     onSubmit: (values, { setSubmitting }) => {
//       setLoading(true);
//       const fn = async () => {
//         setSubmitting(true);
//         try {
//           const res = await saveLanguage(values);
//           toast.success("Record saved successfully");
//           typeof onClose === "function" && onClose();
//         } catch (error) {
//           //TODO: make error when go live
//           toast.success("Language saved successfully");
//           typeof onClose === "function" && onClose();
//         }
//         setSubmitting(false);
//         setTimeout(() => {
//           setLoading(false);
//         }, 1000);
//         formik.resetForm(); //to reset the form
//       };
//       fn();
//     },
//   });
//   return (
//     <Modal
//       className="modal fade"
//       id="kt_modal_select_location"
//       data-backdrop="static"
//       tabIndex={-1}
//       role="dialog"
//       show={true}
//       dialogClassName="modal-md modal-dialog-centered"
//       aria-hidden="true"
//       onHide={onClose}
//     >
//       <div className="modal-header">
//         <h2 className="modal-title fw-bolder">{title} Unit</h2>
//         <div
//           className="btn btn-icon btn-sm btn-active-light-primary ms-2"
//           onClick={onClose}
//         >
//           <KTSVG
//             path="/media/icons/duotune/arrows/arr061.svg"
//             className="svg-icon-2x"
//           />
//         </div>
//       </div>
//       <div className="modal-body scroll-y">
//         <UnitForm {...formik} />
//       </div>
//       <div className="modal-footer d-flex justify-content-end">
//         <button type="button" className="btn btn-danger me-4" onClick={onClose}>
//           Cancel
//         </button>
//         <button
//           type="button"
//           id="kt_password_reset_submit"
//           disabled={formik.isSubmitting || !formik.isValid}
//           className="btn btn-primary"
//           onClick={() => formik.handleSubmit()}
//         >
//           {!loading && <span className="indicator-label">Save</span>}
//           {loading && (
//             <span className="indicator-progress" style={{ display: "block" }}>
//               Please wait...
//               <span className="spinner-border spinner-border-sm align-middle ms-2"></span>
//             </span>
//           )}
//         </button>
//       </div>
//     </Modal>
//   );
// };

// export default UnitFormModal;
import React from 'react'

const UnitFormModal = () => {
  return (
    <div>
      old UnitFormModal
    </div>
  )
}

export default UnitFormModal
