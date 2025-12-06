// <<<<<<< HEAD
// // import { TConfig } from "../../../types/Forms";
// // import { TOptionType } from "../../../types/CustomSelect";
// // import { useState, useEffect } from "react";
// // import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
// // import {
// //   getRegionData,
// //   getUnitData,
// //   getUserData,
// // } from "../../modules/auth/core/_requests";
// // import { useFormik } from "formik";
// // import clsx from "clsx";
// // import moment from "moment";
// // import { FiArrowLeft } from "react-icons/fi";
// // import { ToastContainer, toast } from "react-toastify";
// // import { regionSchema } from "../../../utils/validationSchema/regionSchema";
// // import Select from "../../../components/CustomSelect";
// // import { TagBox } from "../../../components/TagBox";
// // import { TagBoxItem } from "../../../components/TagBox";
// // import { unitSchema } from "../../../utils/validationSchema/unitSchema";
// // import { useNavigate } from "react-router";
// // import {
// //   createUnit,
// //   getAllUnit,
// //   getSingleUnit,
// //   updateUnit,
// // } from "../../request/unitRequest";
// // import { getRegion } from "../../request/regionRequest";
// // import Multiselect from "multiselect-react-dropdown";
// // import { useSearchParams } from "react-router-dom";
// // import { string } from "yup";
// // import FormSkeleton from "../../../components/Skeleton/FormSkeleton";
// // import SelectComponent from "../../../components/CustomSearchSelect";
// // import "./UnitsForm.css";
// // import CustomArrow from "../../../utils/CustomStyleComponent/ArrowComponent";
// // import CustomCrossButton from "../../../utils/CustomStyleComponent/CrossButtonComponent";
// =======
// import { TConfig } from "../../../types/Forms";
// import { TOptionType } from "../../../types/CustomSelect";
// import { useState, useEffect } from "react";
// import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
// import {
//   getRegionData,
//   getUnitData,
//   getUserData,
// } from "../../modules/auth/core/_requests";
// import { useFormik } from "formik";
// import clsx from "clsx";
// import moment from "moment";
// import { FiArrowLeft } from "react-icons/fi";
// import { ToastContainer, toast } from "react-toastify";
// import { regionSchema } from "../../../utils/validationSchema/regionSchema";
// import Select from "../../../components/CustomSelect";
// import { TagBox } from "../../../components/TagBox";
// import { TagBoxItem } from "../../../components/TagBox";
// import { unitSchema } from "../../../utils/validationSchema/unitSchema";
// import { useNavigate } from "react-router";
// import {
//   createUnit,
//   getAllUnit,
//   getSingleUnit,
//   updateUnit,
// } from "../../request/unitRequest";
// import { getRegion } from "../../request/regionRequest";
// import Multiselect from "multiselect-react-dropdown";
// import { useSearchParams } from "react-router-dom";
// import { string } from "yup";
// import FormSkeleton from "../../../components/Skeleton/FormSkeleton";
// import SelectComponent from "../../../components/CustomSearchSelect";
// import "./UnitsForm.css";
// import CustomArrow from "../../../utils/CustomStyleComponent/ArrowComponent";
// import CustomCrossButton from "../../../utils/CustomStyleComponent/CrossButtonComponent";
// import CustomTooltip from "../../../utils/CustomStyleComponent/TooltipComponent";
// >>>>>>> d13ced052af7fbfea4a995eb6eea4e1ed73ee136

// // const UnitForm = ({ url, isEdit }: TConfig) => {
// //   const OptionsStatus: TOptionType<string>[] = [
// //     { value: "active", label: "Active" },
// //     { value: "Inactive", label: "Inactive" },
// //   ];

// //   const [optionsStatus, setOptionStatus] = useState<TOptionType<string>>({
// //     value: "active",
// //     label: "Active",
// //   });
// //   const [queryParameters] = useSearchParams();
// //   const unitID = queryParameters.get("q") || "";

// //   const [loading, setLoading] = useState(false);
// //   const [userData, setUserData] = useState<any>({});
// //   const [predefinedUnit, setPredefinedUnits] = useState([]);
// //   const [activeRegions, setActiveRegions] = useState([]);
// //   const [initload, setInitload] = useState(false);

// //   const [initialValues, setInitialValues] = useState({
// //     name: "",
// //     regions: [],
// //     supportedvalues: [],
// //     status: { value: "active", label: "Active" },
// //     unitType: "",
// //     symbol: "",
// //   });
// //   const navigate = useNavigate();

// //   const handleSNewTag = (tagName: string) => {
// //     if (tagName) {
// //       const newTag: TagBoxItem = {
// //         name: tagName,
// //         id: Date.now(), // generate a unique ID for the new tag
// //       };
// //       formik.setFieldValue("supportedvalues", [
// //         ...formik.values.supportedvalues,
// //         newTag,
// //       ]);
// //     }
// //     // add the new tag to the list of tags
// //   };

// //   const handleSDeleteTag = (tag: TagBoxItem, index: number) => {
// //     const newTags = [...formik.values.supportedvalues];
// //     newTags.splice(index, 1);
// //     formik.setFieldValue("supportedvalues", newTags); // remove the tag at the specified index
// //   };

// //   const handleSubmit = async (payload: object) => {
// //     setLoading(true);
// //     try {
// //       const response = isEdit
// //         ? await updateUnit(payload, unitID)
// //         : await createUnit(payload);
// //       if (response.data.status) {
// //         isEdit
// //           ? toast.success("Unit is edited Successfully")
// //           : toast.success("Unit is Added Successfully");
// //       }
// //     } catch (error) {
// //       toast.error("Network Error");
// //     } finally {
// //       setLoading(false);
// //       !isEdit && formik.resetForm();
// //     }
// //   };

// //   useEffect(() => {
// //     const fetchUserData = async () => {
// //       setLoading(true);
// //       setInitload(true);
// //       try {
// //         const response = await getSingleUnit(unitID); // Call your API to get user data
// //         if (response.data.status) {
// //           setUserData(response.data.data); // Save the data from the API in state
// //         } else {
// //           toast.error(response.data.message);
// //         }
// //       } catch (error) {
// //         toast.error("Network error");
// //       } finally {
// //         setLoading(false);
// //         setInitload(false);
// //       }
// //     };

// //     if (isEdit) {
// //       fetchUserData();
// //     }
// //   }, [isEdit]);

// //   // Update initialValues with data from the API if available
// //   useEffect(() => {
// //     if (userData && isEdit) {
// //       setInitialValues((prevState) => ({
// //         ...prevState,
// //         name: userData.name,
// //         status: userData.status,
// //         regions: userData.regions,
// //         supportedvalues:
// //           userData &&
// //           userData.supportedValues &&
// //           userData.supportedValues.map((supportedValue: any) => {
// //             return { name: supportedValue.value, id: supportedValue._id };
// //           }),
// //         unitType: userData.unitType,
// //         symbol: userData.symbol,
// //       }));
// //     }
// //   }, [userData]);

// //   useEffect(() => {
// //     if (isEdit) {
// //       formik.setValues(initialValues);
// //     }
// //   }, [initialValues, isEdit]);

// //   useEffect(() => {
// //     const fn = async () => {
// //       try {
// //         const resp = await getAllUnit();
// //         if (resp.data.status) {
// //           setPredefinedUnits(resp.data.data);
// //         }
// //       } catch (error) {
// //         toast.error("Network error");
// //       }
// //     };

// //     fn();
// //   }, []);

// //   useEffect(() => {
// //     const fn = async () => {
// //       try {
// //         const resp = await getRegion(`page=1&limit=100`);

// //         if (resp.data.status) {
// //           setActiveRegions(resp.data.data.data);
// //         }
// //       } catch (error) {
// //         toast.error("Network error");
// //       }
// //     };

// //     fn();
// //   }, []);

// //   const formik = useFormik({
// //     initialValues,
// //     validationSchema: unitSchema,
// //     onSubmit: async (values, { setStatus, setSubmitting, setErrors }) => {
// //       const payload = {
// //         name: values.name,
// //         status: "active",
// //         unitType: values.unitType,
// //         symbol: values.symbol,
// //         regions: values.regions.map((region: any) => region.id || region._id),
// //         supportedValues: values.supportedvalues.map((supportedvalue: any) => {
// //           return { value: supportedvalue.name };
// //         }),
// //       };

// //       handleSubmit(payload);
// //     },
// //   });

// //   const style = {
// //     multiselectContainer: {
// //       minheight: "42px",
// //       border: "1px solid var(--bs-gray-100)",

// //       // styles for the multiselect container
// //     },
// //     searchBox: {
// //       minheight: "42px",
// //       fontSize: "1.1rem",
// //       fontWeight: "500",

// //       // styles for the search wrapper
// //     },
// //   };

// //   if (loading && initload) {
// //     return <FormSkeleton numberOfInput={10} />;
// //   }

// //   // const CustomArrow = () => (
// //   //   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
// //   //     <path
// //   //       fill="none"
// //   //       stroke="#7e8299"
// //   //       strokeLinecap="round"
// //   //       strokeLinejoin="round"
// //   //       strokeWidth="2"
// //   //       d="m2 5 6 6 6-6"
// //   //     />
// //   //   </svg>
// //   // );

// //   return (
// //     <div className="card p-5" style={{ maxWidth: "800px" }}>
// //       <div className="card-header p-0 border-1 cursor-pointer">
// //         <div className="card-title m-0">
// //           <div
// //             role={"button"}
// //             className="btn btn-sm btn-light me-5"
// //             onClick={() => navigate("/unit")}
// //           >
// //             <i className="fa-solid fa-arrow-left fs-2"></i>
// //           </div>
// //           <h3 className="fw-bolder m-0">{isEdit ? "Edit" : "Add"} Units</h3>
// //         </div>
// //       </div>
// //       <div className=" w-100 w-md-100 pt-5" id="kt_login_signin_form">
// //         <div className="d-flex flex-column flex-md-row  mb-3 w-100">
// //           <div className="d-flex flex-column flex-md-column w-md-50 w-100 me-md-10">
// //             <label className="form-label fs-6 fw-bolder text-dark required">
// //               Name
// //             </label>
// //             <SelectComponent
// //               options={predefinedUnit}
// //               selectedKey={"name"}
// //               onSelect={async (e: any) => {
// //                 await formik.setFieldValue("name", e && e.name);
// //                 await formik.setFieldValue("symbol", e && e.symbol);
// //                 await formik.setFieldValue("unitType", e && e.unitType);
// //                 await formik.setFieldTouched("name");
// //               }}
// //               onInputChange={async (value: any) => {
// //                 await formik.setFieldValue("name", value && value);
// //                 await formik.setFieldTouched("name");
// //               }}
// //               selectedOption={formik.values.name}
// //               onFocusChange={async (value) => {
// //                 if (value) {
// //                   await formik.setFieldTouched("name");
// //                 }
// //               }}
// //             />
// //             {/* <Multiselect
// //               options={predefinedUnit}
// //               displayValue="name"
// //               selectionLimit={1}
// //               onSelect={async (e) => {
// //                 await formik.setFieldValue("name", e[0].name);
// //                 await formik.setFieldValue("symbol", e[0].symbol);
// //                 await formik.setFieldValue("unitType", e[0].unitType);
// //                 await formik.setFieldTouched("name");
// //               }}
// //               onRemove={async (e) => {
// //                 await formik.setFieldValue("name", "");
// //                 await formik.setFieldValue("symbol", "");
// //                 await formik.setFieldValue("unitType", "");
// //                 await formik.setFieldTouched("name");
// //               }}
// //               selectedValues={predefinedUnit.filter(
// //                 (unit: any) =>
// //                   unit.name == formik.values.name &&
// //                   (isEdit ? unit.isSelected == true : unit.isSelected == false)
// //               )}
// //               keepSearchTerm={true}
// //               onKeyPressFn={(e) => {
// //                 if (e.key == "Enter") {
// //                   let payload = {
// //                     name: e.target.value,
// //                   };
// //                   formik.setFieldValue("name", e.target.value);
// //                 }
// //               }}
// //             /> */}
// //             {formik.touched.name && formik.errors.name && (
// //               <div className="fv-plugins-message-container">
// //                 <div className="fv-help-block">
// //                   <span role="alert">{formik.errors.name}</span>
// //                 </div>
// //               </div>
// //             )}
// //           </div>
// //           <div className="d-flex flex-column flex-md-column w-md-50 w-100">
// //             <label className="form-label fs-6 fw-bolder text-dark required">
// //               Symbol
// //             </label>
// //             <input
// //               placeholder="Enter Unit Symbol"
// //               disabled={loading}
// //               {...formik.getFieldProps("symbol")}
// //               className={clsx(
// //                 "form-control bg-transparent ",
// //                 {
// //                   "is-invalid": formik.touched.symbol && formik.errors.symbol,
// //                 },
// //                 {
// //                   "is-valid": formik.touched.symbol && !formik.errors.symbol,
// //                 }
// //               )}
// //               type="text"
// //             />
// //             {formik.touched.symbol && formik.errors.symbol && (
// //               <div className="fv-plugins-message-container">
// //                 <div className="fv-help-block">
// //                   <span role="alert">{formik.errors.symbol}</span>
// //                 </div>
// //               </div>
// //             )}
// //           </div>
// //         </div>

// //         <div className="d-flex flex-column flex-md-row  mb-3 w-100">
// //           <div className="d-flex flex-column flex-md-column w-md-50 w-100 me-md-10">
// //             <label className="form-label fs-6 fw-bolder text-dark required">
// //               Type
// //             </label>
// //             <input
// //               placeholder="Enter Unit Type"
// //               disabled={loading}
// //               {...formik.getFieldProps("unitType")}
// //               className={clsx(
// //                 "form-control bg-transparent ",
// //                 {
// //                   "is-invalid":
// //                     formik.touched.unitType && formik.errors.unitType,
// //                 },
// //                 {
// //                   "is-valid":
// //                     formik.touched.unitType && !formik.errors.unitType,
// //                 }
// //               )}
// //               type="text"
// //             />
// //             {formik.touched.unitType && formik.errors.unitType && (
// //               <div className="fv-plugins-message-container">
// //                 <div className="fv-help-block">
// //                   <span role="alert">{formik.errors.unitType}</span>
// //                 </div>
// //               </div>
// //             )}
// //           </div>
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

// //         <div className="d-flex flex-column flex-md-row w-md-100 mb-3 w-100">
// //           <div className="d-flex flex-column flex-md-column w-md-100 w-100 ">
// //             <label className="form-label fs-6 fw-bolder text-dark">
// //               Regions
// //             </label>
// //             <div onClick={() => formik.setFieldTouched("regions")}>
// //               <Multiselect
// //                 options={activeRegions}
// //                 style={style}
// //                 avoidHighlightFirstOption={true}
// //                 displayValue="regionName"
// //                 showArrow={true}
// //                 customArrow={<CustomArrow />}
// //                 customCloseIcon={<CustomCrossButton/>}
// //                 selectedValues={formik.values.regions}
// //                 placeholder="Select Regions"
// //                 onSelect={async (e) => {
// //                   await formik.setFieldValue("regions", e);
// //                   formik.setFieldTouched("regions");
// //                 }}
// //                 onRemove={async (e) => {
// //                   await formik.setFieldValue("regions", e);
// //                   formik.setFieldTouched("regions");
// //                 }}
// //                 keepSearchTerm={true}
// //               />
// //             </div>
// //             {formik.touched?.regions && formik.errors?.regions && (
// //               <div className="fv-plugins-message-container">
// //                 <div className="fv-help-block">
// //                   <span role="alert">{formik.errors.regions}</span>
// //                 </div>
// //               </div>
// //             )}
// //           </div>
// //         </div>

// //         <div className="d-flex flex-column flex-md-row w-md-100 mb-3 w-100">
// //           <div className="d-flex flex-column flex-md-column w-md-100 w-100 ">
// //             <label className="form-label fs-6 fw-bolder text-dark">
// //               Supported Values
// //             </label>
// //             <TagBox
// //               tags={formik.values.supportedvalues}
// //               handleNew={handleSNewTag}
// //               handleDelete={handleSDeleteTag}
// //               placeholder={"Supported Values"}
// //               disabled={loading}
// //             />
// //           </div>
// //         </div>
// //         {/* end::Form group */}

// //         {/* begin::Action */}
// //         <div className="d-flex flex-column flex-md-row mt-5 mb-3 w-100 w-md-100 justify-content-end">
// //           <button
// //             onClick={() => formik.handleSubmit()}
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

// // export default UnitForm;

// import React from 'react'

// const UnitsForm = () => {
//   return (
// <<<<<<< HEAD
//     <div>
//       old UnitsForm
// =======
//     <div className="card p-5" style={{ maxWidth: "800px" }}>
//       <div className="card-header p-0 border-1 cursor-pointer">
//         <div className="card-title m-0">
//           <div
//             role={"button"}
//             className="btn btn-sm btn-light me-5"
//             onClick={() => navigate("/unit")}
//           >
//             <i className="fa-solid fa-arrow-left fs-2"></i>
//           </div>
//           <h3 className="fw-bolder m-0">{isEdit ? "Edit" : "Add"} Units</h3>
//         </div>
//       </div>
//       <div className=" w-100 w-md-100 pt-5" id="kt_login_signin_form">
//         <div className="d-flex flex-column flex-md-row  mb-3 w-100">
//           <div className="d-flex flex-column flex-md-column w-md-50 w-100 me-md-10">
//             <label className="form-label fs-6 fw-bolder text-dark required">
//               Name
//             </label>
//             <SelectComponent
//               options={predefinedUnit}
//               selectedKey={"name"}
//               onSelect={async (e: any) => {
//                 await formik.setFieldValue("name", e && e.name);
//                 await formik.setFieldValue("symbol", e && e.symbol);
//                 await formik.setFieldValue("unitType", e && e.unitType);
//                 await formik.setFieldTouched("name");
//               }}
//               onInputChange={async (value: any) => {
//                 await formik.setFieldValue("name", value && value);
//                 await formik.setFieldTouched("name");
//               }}
//               selectedOption={formik.values.name}
//               onFocusChange={async (value) => {
//                 if (value) {
//                   await formik.setFieldTouched("name");
//                 }
//               }}
//             />
//             {/* <Multiselect
//               options={predefinedUnit}
//               displayValue="name"
//               selectionLimit={1}
//               onSelect={async (e) => {
//                 await formik.setFieldValue("name", e[0].name);
//                 await formik.setFieldValue("symbol", e[0].symbol);
//                 await formik.setFieldValue("unitType", e[0].unitType);
//                 await formik.setFieldTouched("name");
//               }}
//               onRemove={async (e) => {
//                 await formik.setFieldValue("name", "");
//                 await formik.setFieldValue("symbol", "");
//                 await formik.setFieldValue("unitType", "");
//                 await formik.setFieldTouched("name");
//               }}
//               selectedValues={predefinedUnit.filter(
//                 (unit: any) =>
//                   unit.name == formik.values.name &&
//                   (isEdit ? unit.isSelected == true : unit.isSelected == false)
//               )}
//               keepSearchTerm={true}
//               onKeyPressFn={(e) => {
//                 if (e.key == "Enter") {
//                   let payload = {
//                     name: e.target.value,
//                   };
//                   formik.setFieldValue("name", e.target.value);
//                 }
//               }}
//             /> */}
//             {formik.touched.name && formik.errors.name && (
//               <div className="fv-plugins-message-container">
//                 <div className="fv-help-block">
//                   <span role="alert">{formik.errors.name}</span>
//                 </div>
//               </div>
//             )}
//           </div>
//           <div className="d-flex flex-column flex-md-column w-md-50 w-100">
//             <label className="form-label fs-6 fw-bolder text-dark required">
//               Symbol
//             </label>
//             <input
//               placeholder="Enter Unit Symbol"
//               disabled={loading}
//               {...formik.getFieldProps("symbol")}
//               className={clsx(
//                 "form-control bg-transparent ",
//                 {
//                   "is-invalid": formik.touched.symbol && formik.errors.symbol,
//                 },
//                 {
//                   "is-valid": formik.touched.symbol && !formik.errors.symbol,
//                 }
//               )}
//               type="text"
//             />
//             {formik.touched.symbol && formik.errors.symbol && (
//               <div className="fv-plugins-message-container">
//                 <div className="fv-help-block">
//                   <span role="alert">{formik.errors.symbol}</span>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>

//         <div className="d-flex flex-column flex-md-row  mb-3 w-100">
//           <div className="d-flex flex-column flex-md-column w-md-50 w-100 me-md-10">
//             <label className="form-label fs-6 fw-bolder text-dark required">
//               Type
//             </label>
//             <input
//               placeholder="Enter Unit Type"
//               disabled={loading}
//               {...formik.getFieldProps("unitType")}
//               className={clsx(
//                 "form-control bg-transparent ",
//                 {
//                   "is-invalid":
//                     formik.touched.unitType && formik.errors.unitType,
//                 },
//                 {
//                   "is-valid":
//                     formik.touched.unitType && !formik.errors.unitType,
//                 }
//               )}
//               type="text"
//             />
//             {formik.touched.unitType && formik.errors.unitType && (
//               <div className="fv-plugins-message-container">
//                 <div className="fv-help-block">
//                   <span role="alert">{formik.errors.unitType}</span>
//                 </div>
//               </div>
//             )}
//           </div>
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
//           <div className="d-flex flex-column flex-md-column w-md-100 w-100 ">
//             <label className="form-label fs-6 fw-bolder text-dark">
//               Regions
//             </label>
//             <div onClick={() => formik.setFieldTouched("regions")}>
//               <Multiselect
//                 options={activeRegions}
//                 style={style}
//                 avoidHighlightFirstOption={true}
//                 displayValue="regionName"
//                 showArrow={true}
//                 customArrow={<CustomArrow />}
//                 customCloseIcon={<CustomCrossButton/>}
//                 selectedValues={formik.values.regions}
//                 placeholder="Select Regions"
//                 onSelect={async (e) => {
//                   await formik.setFieldValue("regions", e);
//                   formik.setFieldTouched("regions");
//                 }}
//                 onRemove={async (e) => {
//                   await formik.setFieldValue("regions", e);
//                   formik.setFieldTouched("regions");
//                 }}
//                 keepSearchTerm={true}
//                 selectedValueDecorator={(value: string, option: any) => {
//                   return (
//                     <CustomTooltip value={value} option={option}/>
//                   );
//                 }}
//               />
//             </div>
//             {formik.touched?.regions && formik.errors?.regions && (
//               <div className="fv-plugins-message-container">
//                 <div className="fv-help-block">
//                   <span role="alert">{formik.errors.regions}</span>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>

//         <div className="d-flex flex-column flex-md-row w-md-100 mb-3 w-100">
//           <div className="d-flex flex-column flex-md-column w-md-100 w-100 ">
//             <label className="form-label fs-6 fw-bolder text-dark">
//               Supported Values
//             </label>
//             <TagBox
//               tags={formik.values.supportedvalues}
//               handleNew={handleSNewTag}
//               handleDelete={handleSDeleteTag}
//               placeholder={"Supported Values"}
//               disabled={loading}
//             />
//           </div>
//         </div>
//         {/* end::Form group */}

//         {/* begin::Action */}
//         <div className="d-flex flex-column flex-md-row mt-5 mb-3 w-100 w-md-100 justify-content-end">
//           <button
//             onClick={() => formik.handleSubmit()}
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

// export default UnitsForm
import React from 'react'

const UnitsForm = () => {
  return (
    <div>
      old UnitsForm
    </div>
  )
}

export default UnitsForm
