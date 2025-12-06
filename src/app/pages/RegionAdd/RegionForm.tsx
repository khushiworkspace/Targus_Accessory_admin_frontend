// <<<<<<< HEAD
// // import { TConfig } from "../../../types/Forms";
// // import { TOptionType } from "../../../types/CustomSelect";
// // import { useState, useEffect } from "react";
// // import { useFormik } from "formik";
// // import clsx from "clsx";
// // import { FiArrowLeft } from "react-icons/fi";
// // import { ToastContainer, toast } from "react-toastify";
// // import { regionSchema } from "../../../utils/validationSchema/regionSchema";
// // import Select from "../../../components/CustomSelect";
// // import { useNavigate } from "react-router";
// // import Multiselect from "multiselect-react-dropdown";
// // import { getLanguage } from "../../request/languageRequest";
// // import {
// //   createRegion,
// //   getSingleRegion,
// //   updateRegion,
// // } from "../../request/regionRequest";
// // import { useSearchParams } from "react-router-dom";
// // import FormSkeleton from "../../../components/Skeleton/FormSkeleton";
// // import CustomArrow from "../../../utils/CustomStyleComponent/ArrowComponent";
// // import CustomCrossButton from "../../../utils/CustomStyleComponent/CrossButtonComponent";
// =======
// import { TConfig } from "../../../types/Forms";
// import { TOptionType } from "../../../types/CustomSelect";
// import { useState, useEffect } from "react";
// import { useFormik } from "formik";
// import clsx from "clsx";
// import { FiArrowLeft } from "react-icons/fi";
// import { ToastContainer, toast } from "react-toastify";
// import { regionSchema } from "../../../utils/validationSchema/regionSchema";
// import Select from "../../../components/CustomSelect";
// import { useNavigate } from "react-router";
// import Multiselect from "multiselect-react-dropdown";
// import { getLanguage } from "../../request/languageRequest";
// import {
//   createRegion,
//   getSingleRegion,
//   updateRegion,
// } from "../../request/regionRequest";
// import { useSearchParams } from "react-router-dom";
// import FormSkeleton from "../../../components/Skeleton/FormSkeleton";
// import CustomArrow from "../../../utils/CustomStyleComponent/ArrowComponent";
// import CustomCrossButton from "../../../utils/CustomStyleComponent/CrossButtonComponent";
// import CustomTooltip from "../../../utils/CustomStyleComponent/TooltipComponent";
// >>>>>>> d13ced052af7fbfea4a995eb6eea4e1ed73ee136

// // const RegionForm = ({ url, isEdit }: TConfig) => {
// //   const navigate = useNavigate();
// //   const OptionsRole: TOptionType<string>[] = [
// //     { value: "english", label: "English" },
// //     { value: "french", label: "French" },
// //     { value: "spanish", label: "Spanish" },
// //   ];
// //   const OptionsStatus: TOptionType<string>[] = [
// //     { value: "active", label: "Active" },
// //     { value: "Inactive", label: "Inactive" },
// //   ];
// //   const [optionRole, setOptionRole] = useState<TOptionType<string>>({
// //     value: "english",
// //     label: "English",
// //   });
// //   const [optionsStatus, setOptionStatus] = useState<TOptionType<string>>({
// //     value: "active",
// //     label: "Active",
// //   });

// //   const [queryParameters] = useSearchParams();
// //   const userID = queryParameters.get("q") || "";

// //   const [loading, setLoading] = useState(false);
// //   const [hasErrors, setHasErrors] = useState<boolean>(false);
// //   const [alllanguage, setAllLanguage] = useState([]);
// //   const [message, setMessage] = useState<string>("Enter Your Details");
// //   const [userData, setUserData] = useState<any>({});
// //   const [initload, setInitload] = useState(false);

// <<<<<<< HEAD
// //   const [initialValues, setInitialValues] = useState({
// //     regionName: "",
// //     notes: "",
// //     language: [],
// //     regionUrl: "",
// //     status: { value: "active", label: "Active" },
// //   });

// //   const handleSubmit = async (data: any) => {
// //     let payload = {
// //       regionName: data.regionName,
// //       regionUrl: data.regionUrl,
// //       language: data.language.map(
// //         (languages: any) => languages.id || languages._id
// //       ),
// //       notes: ["new"],
// //       status: "active",
// //     };
// //     setLoading(true);
// //     try {
// //       const res = isEdit
// //         ? await updateRegion(payload, userID)
// //         : await createRegion(payload);
// //       if (res.data.status) {
// //         isEdit
// //           ? toast.success("Region is edited Successfully")
// //           : toast.success("Region is Added Successfully");
// //       } else {
// //         toast.error(res.data.message);
// //       }
// //     } catch (error) {
// //       toast.error("Network Error");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };
// =======
//   const [initialValues, setInitialValues] = useState({
//     regionName: "",
//     notes: "",
//     language: [],
//     regionUrl: "",
//     shopify_shop: "",
//     shopify_api_access_token: "",
//     status: { value: "active", label: "Active" },
//   });

//   const handleSubmit = async (data: any) => {
//     let payload = {
//       regionName: data.regionName,
//       regionUrl: data.regionUrl,
//       language: data.language.map(
//         (languages: any) => languages.id || languages._id
//       ),
//       notes: ["new"],
//       shopify_shop: data.shopify_shop,
//       shopify_api_access_token: data.shopify_api_access_token,
//       status: "active",
//     };
//     setLoading(true);
//     try {
//       const res = isEdit
//         ? await updateRegion(payload, userID)
//         : await createRegion(payload);
//       if (res.data.status) {
//         isEdit
//           ? toast.success("Region is edited Successfully")
//           : toast.success("Region is Added Successfully");
//       } else {
//         toast.error(res.data.message);
//       }
//     } catch (error) {
//       toast.error("Network Error");
//     } finally {
//       setLoading(false);
//     }
//   };
// >>>>>>> d13ced052af7fbfea4a995eb6eea4e1ed73ee136

// //   useEffect(() => {
// //     const fn = async () => {
// //       try {
// //         const resp = await getLanguage();
// //         if (resp.data.status) {
// //           setAllLanguage(resp.data.data.data);
// //         }
// //       } catch (error) {
// //         toast.error("Network error");
// //       }
// //     };

// //     fn();
// //   }, []);

// //   useEffect(() => {
// //     const fetchRegionData = async () => {
// //       setLoading(true);
// //       setInitload(true);
// //       try {
// //         const response = await getSingleRegion(userID); // Call your API to get user data
// //         if (response.data.status) {
// //           setUserData(response.data.data); // Save the data from the API in state
// //         } else {
// //           toast.error("Something went wrong");
// //         }
// //       } catch (error) {
// //         toast.error("Network Error");
// //       } finally {
// //         setLoading(false);
// //         setInitload(true);
// //       }
// //     };

// //     if (isEdit) {
// //       fetchRegionData();
// //     }
// //   }, [isEdit]);

// //   // Update initialValues with data from the API if available

// //   useEffect(() => {
// //     if (userData && isEdit) {
// //       formik.setValues(userData);
// //     }
// //   }, [initialValues, isEdit, userData]);

// <<<<<<< HEAD
// //   const formik = useFormik({
// //     initialValues,
// //     validationSchema: regionSchema,
// //     onSubmit: async (values, { setStatus, setSubmitting, setErrors }) => {
// //       const payload = {
// //         regionName: values.regionName,
// //         notes: values.notes,
// //         language: values.language,
// //         regionUrl: values.regionUrl,
// //         status: values.status.value,
// //       };
// //       handleSubmit(payload);
// //     },
// //   });
// //   const style = {
// //     multiselectContainer: {
// //       minheight: "44px",
// //       border: "1px solid var(--bs-gray-100)",
// =======
//   const formik = useFormik({
//     initialValues,
//     validationSchema: regionSchema,
//     onSubmit: async (values, { setStatus, setSubmitting, setErrors }) => {
//       const payload = {
//         regionName: values.regionName,
//         notes: values.notes,
//         language: values.language,
//         regionUrl: values.regionUrl,
//         status: values.status.value,
//         shopify_shop: values.shopify_shop,
//         shopify_api_access_token: values.shopify_api_access_token,
//       };
//       handleSubmit(payload);
//     },
//   });
//   const style = {
//     multiselectContainer: {
//       minheight: "44px",
//       border: "1px solid var(--bs-gray-100)",
// >>>>>>> d13ced052af7fbfea4a995eb6eea4e1ed73ee136

// //       // styles for the multiselect container
// //     },
// //     searchBox: {
// //       minheight: "44px",
// //       fontWeight: "500",

// //       // styles for the search wrapper
// //     },
// //   };

// //   if (loading && initload) {
// //     return <FormSkeleton numberOfInput={10} />;
// //   }

// //   return (
// //     <div className="card p-5" style={{ maxWidth: "800px" }}>
// //       <div className="card-header p-0 border-1 cursor-pointer">
// //         <div className="card-title m-0">
// //           <div
// //             role={"button"}
// //             className="btn btn-sm btn-light me-5"
// //             onClick={() => navigate("/region")}
// //           >
// //             <i className="fa-solid fa-arrow-left fs-2"></i>
// //           </div>
// //           <h3 className="fw-bolder m-0">{isEdit ? "Edit" : "Add"} Region</h3>
// //         </div>
// //       </div>
// //       <div className=" w-100 w-md-100 pt-5">
// //         <div className="d-flex flex-column flex-md-row  mb-3 w-100">
// //           <div className="d-flex flex-column flex-md-column w-md-50 w-100 me-md-10">
// //             <label className="form-label fs-6 fw-bolder text-dark required">
// //               Name
// //             </label>
// //             <input
// //               placeholder="Name"
// //               disabled={loading}
// //               {...formik.getFieldProps("regionName")}
// //               className={clsx(
// //                 "form-control bg-transparent ",
// //                 {
// //                   "is-invalid":
// //                     formik.touched.regionName && formik.errors.regionName,
// //                 },
// //                 {
// //                   "is-valid":
// //                     formik.touched.regionName && !formik.errors.regionName,
// //                 }
// //               )}
// //               type="text"
// //             />
// //             {formik.touched.regionName && formik.errors.regionName && (
// //               <div className="fv-plugins-message-container">
// //                 <div className="fv-help-block">
// //                   <span role="alert">{formik.errors.regionName}</span>
// //                 </div>
// //               </div>
// //             )}
// //           </div>
// //           <div className="d-flex flex-column flex-md-column w-md-50 w-100 ">
// //             <label className="form-label fs-6 fw-bolder text-dark required">
// //               Url
// //             </label>
// //             <input
// //               type="text"
// //               disabled={loading}
// //               placeholder="https://au.targus.com"
// //               {...formik.getFieldProps("regionUrl")}
// //               className={clsx(
// //                 "form-control bg-transparent",
// //                 {
// //                   "is-invalid":
// //                     formik.touched.regionUrl && formik.errors.regionUrl,
// //                 },
// //                 {
// //                   "is-valid":
// //                     formik.touched.regionUrl && !formik.errors.regionUrl,
// //                 }
// //               )}
// //             />
// //             {formik.touched.regionUrl && formik.errors.regionUrl && (
// //               <div className="fv-plugins-message-container">
// //                 <div className="fv-help-block">
// //                   <span role="alert">{formik.errors.regionUrl}</span>
// //                 </div>
// //               </div>
// //             )}
// //           </div>
// //         </div>
// //         {/* end::Form group */}

// //         <div className="d-flex flex-column flex-md-row w-md-100 mb-3 w-100">
// //           <div className="d-flex flex-column flex-md-column w-md-50 w-100 me-md-10">
// //             <label className="form-label fs-6 fw-bolder text-dark required ">
// //               Language
// //             </label>
// //             <div onClick={() => formik.setFieldTouched("language")}>
// //               <Multiselect
// //                 style={style}
// //                 placeholder={"Select Languages"}
// //                 options={alllanguage}
// //                 customArrow={<CustomArrow />}
// //                 customCloseIcon={<CustomCrossButton/>}
// //                 displayValue="languageName"
// //                 selectedValues={formik.values.language}
// //                 onSelect={async (e) => {
// //                   await formik.setFieldValue("language", e);
// //                   formik.setFieldTouched("language");
// //                 }}
// //                 onRemove={async (e) => {
// //                   await formik.setFieldValue("language", e);
// //                   formik.setFieldTouched("language");
// //                 }}
// //               />
// //               {formik.touched?.language && formik.errors?.language && (
// //                 <div className="fv-plugins-message-container">
// //                   <div className="fv-help-block">
// //                     <span role="alert">{formik.errors.language}</span>
// //                   </div>
// //                 </div>
// //               )}
// //             </div>
// //           </div>

// //           {/* begin::Form group */}

// //           <div className="d-flex flex-column flex-md-column w-md-50 w-100">
// //             <label className="form-label fs-6 fw-bolder text-dark">
// //               Status
// //             </label>
// //             <Select
// //               value={optionsStatus}
// //               name="Select status"
// //               onChange={(v: any) => {
// //                 setOptionStatus(v);
// //                 formik.setFieldValue("status", v);
// //               }}
// //               options={OptionsStatus}
// //             />
// //           </div>
// //         </div>

// //         {/* end::Form group */}
// //         <div className="d-flex flex-column flex-md-row w-md-50 w-100 pe-md-5">
// //           <div className="d-flex flex-column flex-md-column w-md-100  ">
// //             <label className="form-label fs-6 fw-bolder text-dark">Notes</label>
// //             <textarea
// //               autoComplete="off"
// //               disabled={loading}
// //               placeholder="Notes"
// //               {...formik.getFieldProps("notes")}
// //               className="form-control bg-transparent"
// //             />
// //             {formik.touched.notes && formik.errors.notes && (
// //               <div className="fv-plugins-message-container">
// //                 <div className="fv-help-block">
// //                   <span role="alert">{formik.errors.notes}</span>
// //                 </div>
// //               </div>
// //             )}
// //           </div>
// //         </div>

// //         {/* begin::Action */}
// //         <div className="d-flex flex-column flex-md-row mt-5 mb-3 w-100 w-md-100 justify-content-end">
// //           <button
// //             onClick={() => formik.handleSubmit()}
// //             id="kt_sign_in_submit"
// //             className="btn btn-primary"
// //             disabled={loading || !formik.isValid}
// //           >
// //             {!loading && (
// //               <span className="indicator-label">
// //                 {isEdit ? "Save" : "Save"}
// //               </span>
// //             )}
// //             {loading && (
// //               <span className="indicator-progress" style={{ display: "block" }}>
// //                 Please wait...
// //                 <span className="spinner-border spinner-border-sm align-middle ms-2"></span>
// //               </span>
// //             )}
// //           </button>
// //         </div>
// //         {/* end::Action */}
// //       </div>
// //     </div>
// //   );
// // };

// // export default RegionForm;
// import React from 'react'

// export default function RegionForm() {
//   return (
// <<<<<<< HEAD
//     <div>
//       old RegionForm
// =======
//     <div className="card p-5" style={{ maxWidth: "800px" }}>
//       <div className="card-header p-0 border-1 cursor-pointer">
//         <div className="card-title m-0">
//           <div
//             role={"button"}
//             className="btn btn-sm btn-light me-5"
//             onClick={() => navigate("/region")}
//           >
//             <i className="fa-solid fa-arrow-left fs-2"></i>
//           </div>
//           <h3 className="fw-bolder m-0">{isEdit ? "Edit" : "Add"} Region</h3>
//         </div>
//       </div>
//       <div className=" w-100 w-md-100 pt-5">
//         <div className="d-flex flex-column flex-md-row  mb-3 w-100">
//           <div className="d-flex flex-column flex-md-column w-md-50 w-100 me-md-10">
//             <label className="form-label fs-6 fw-bolder text-dark required">
//               Name
//             </label>
//             <input
//               placeholder="Name"
//               disabled={loading}
//               {...formik.getFieldProps("regionName")}
//               className={clsx(
//                 "form-control bg-transparent ",
//                 {
//                   "is-invalid":
//                     formik.touched.regionName && formik.errors.regionName,
//                 },
//                 {
//                   "is-valid":
//                     formik.touched.regionName && !formik.errors.regionName,
//                 }
//               )}
//               type="text"
//             />
//             {formik.touched.regionName && formik.errors.regionName && (
//               <div className="fv-plugins-message-container">
//                 <div className="fv-help-block">
//                   <span role="alert">{formik.errors.regionName}</span>
//                 </div>
//               </div>
//             )}
//           </div>
//           <div className="d-flex flex-column flex-md-column w-md-50 w-100 ">
//             <label className="form-label fs-6 fw-bolder text-dark required">
//               Url
//             </label>
//             <input
//               type="text"
//               disabled={loading}
//               placeholder="https://au.targus.com"
//               {...formik.getFieldProps("regionUrl")}
//               className={clsx(
//                 "form-control bg-transparent",
//                 {
//                   "is-invalid":
//                     formik.touched.regionUrl && formik.errors.regionUrl,
//                 },
//                 {
//                   "is-valid":
//                     formik.touched.regionUrl && !formik.errors.regionUrl,
//                 }
//               )}
//             />
//             {formik.touched.regionUrl && formik.errors.regionUrl && (
//               <div className="fv-plugins-message-container">
//                 <div className="fv-help-block">
//                   <span role="alert">{formik.errors.regionUrl}</span>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//         {/* end::Form group */}

//         <div className="d-flex flex-column flex-md-row w-md-100 mb-3 w-100">
//           <div className="d-flex flex-column flex-md-column w-md-50 w-100 me-md-10">
//             <label className="form-label fs-6 fw-bolder text-dark required ">
//               Language
//             </label>
//             <div onClick={() => formik.setFieldTouched("language")}>
//               <Multiselect
//                 style={style}
//                 placeholder={"Select Languages"}
//                 options={alllanguage}
//                 customArrow={<CustomArrow />}
//                 customCloseIcon={<CustomCrossButton />}
//                 displayValue="languageName"
//                 selectedValues={formik.values.language}
//                 onSelect={async (e) => {
//                   await formik.setFieldValue("language", e);
//                   formik.setFieldTouched("language");
//                 }}
//                 onRemove={async (e) => {
//                   await formik.setFieldValue("language", e);
//                   formik.setFieldTouched("language");
//                 }}
//                 selectedValueDecorator={(value: string, option: any) => {
//                   return <CustomTooltip value={value} option={option} />;
//                 }}
//               />
//               {formik.touched?.language && formik.errors?.language && (
//                 <div className="fv-plugins-message-container">
//                   <div className="fv-help-block">
//                     <span role="alert">{formik.errors.language}</span>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* begin::Form group */}

//           <div className="d-flex flex-column flex-md-column w-md-50 w-100">
//             <label className="form-label fs-6 fw-bolder text-dark">
//               Status
//             </label>
//             <Select
//               value={optionsStatus}
//               name="Select status"
//               onChange={(v: any) => {
//                 setOptionStatus(v);
//                 formik.setFieldValue("status", v);
//               }}
//               options={OptionsStatus}
//             />
//           </div>
//         </div>

//         <div className="d-flex flex-column flex-md-row w-md-100 mb-3 w-100">
//           <div className="d-flex flex-column flex-md-column w-md-50 w-100 me-md-10">
//             <label className="form-label fs-6 fw-bolder text-dark required ">
//               Shop Name
//             </label>
            
//             <input
//               placeholder="Shop Name"
//               disabled={loading}
//               {...formik.getFieldProps("shopify_shop")}
//               className={clsx(
//                 "form-control bg-transparent ",
//                 {
//                   "is-invalid":
//                     formik.touched.shopify_shop && formik.errors.shopify_shop,
//                 },
//                 {
//                   "is-valid":
//                     formik.touched.shopify_shop && !formik.errors.shopify_shop,
//                 }
//               )}
//               type="text"
//             />
//               {formik.touched?.shopify_shop && formik.errors?.shopify_shop && (
//                 <div className="fv-plugins-message-container">
//                   <div className="fv-help-block">
//                     <span role="alert">{formik.errors.shopify_shop}</span>
//                   </div>
//                 </div>
//               )}
            
//           </div>

          

//           <div className="d-flex flex-column flex-md-column w-md-50 w-100">
//             <label className="form-label fs-6 fw-bolder text-dark">
//               Access Token
//             </label>
//             <input
//               placeholder="Access Token"
//               disabled={loading}
//               {...formik.getFieldProps("shopify_api_access_token")}
//               className={clsx(
//                 "form-control bg-transparent ",
//                 {
//                   "is-invalid":
//                     formik.touched.shopify_api_access_token && formik.errors.shopify_api_access_token,
//                 },
//                 {
//                   "is-valid":
//                     formik.touched.shopify_api_access_token && !formik.errors.shopify_api_access_token,
//                 }
//               )}
//               type="text"
//             />
//               {formik.touched?.shopify_api_access_token && formik.errors?.shopify_api_access_token && (
//                 <div className="fv-plugins-message-container">
//                   <div className="fv-help-block">
//                     <span role="alert">{formik.errors.shopify_api_access_token}</span>
//                   </div>
//                 </div>
//               )}
//           </div>
//         </div>

//         {/* end::Form group */}
//         <div className="d-flex flex-column flex-md-row w-md-50 w-100 pe-md-5">
//           <div className="d-flex flex-column flex-md-column w-md-100  ">
//             <label className="form-label fs-6 fw-bolder text-dark">Notes</label>
//             <textarea
//               autoComplete="off"
//               disabled={loading}
//               placeholder="Notes"
//               {...formik.getFieldProps("notes")}
//               className="form-control bg-transparent"
//             />
//             {formik.touched.notes && formik.errors.notes && (
//               <div className="fv-plugins-message-container">
//                 <div className="fv-help-block">
//                   <span role="alert">{formik.errors.notes}</span>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* begin::Action */}
//         <div className="d-flex flex-column flex-md-row mt-5 mb-3 w-100 w-md-100 justify-content-end">
//           <button
//             onClick={() => formik.handleSubmit()}
//             id="kt_sign_in_submit"
//             className="btn btn-primary"
//             disabled={loading || !formik.isValid}
//           >
//             {!loading && (
//               <span className="indicator-label">
//                 {isEdit ? "Save" : "Save"}
//               </span>
//             )}
//             {loading && (
//               <span className="indicator-progress" style={{ display: "block" }}>
//                 Please wait...
//                 <span className="spinner-border spinner-border-sm align-middle ms-2"></span>
//               </span>
//             )}
//           </button>
//         </div>
//         {/* end::Action */}
//       </div>
// >>>>>>> d13ced052af7fbfea4a995eb6eea4e1ed73ee136
//     </div>
//   )
// }
import React from 'react'

function RegionForm() {
  return (
    <div>
      old RegionForm
    </div>
  )
}

export default RegionForm
