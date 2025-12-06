const generateFormsFields = require("../GenerateFormsFields/GenerateFormsFields");
const generateFile = require("../GenerateFormsFields/GenerateFile");
const capitalizeFirstLetter = require("../utils/capitalizeFirstLetter")
const generateValidation = require("../GenerateValidations/GenerateValidations")




const getInputandType = (string) => {
    const regex = /[#*]/;
    const found = string.match(regex);
    if (found) {
      return {
        name: string.slice(0, found.index),
        type: string.slice(found.index),
      };
    } else {
      return {
        name: string,
        type: "",
      };
    }
  };

  const dirPath = `./src/generatedFormModal`;

  function generateFormModal(fieldArray, tab) {
  const tabName  = capitalizeFirstLetter(tab)
  const fileName = `${tabName}FormModal.tsx`;
  try {
    const fields = fieldArray.split(",").map((field) => {
      return getInputandType(field);
    });

    const fieldContent = fields
      .map((field) => {
        return generateFormsFields(field.name, field.type, true);
      })
      .join("");




      const FormModalContent = `
import ${tabName}Form from "../generatedForms/${tabName}";
import { useFormik } from "formik";
import { toast } from "react-toastify";
import { useState } from "react";
import { add${tabName} } from "../generatedRequest/${tab}";
import { ${tabName}Schema } from "../generatedValidations/${tabName}Schema";

type T${tabName}ModalProps = {
  currentRecord: any;
  isEdit?: boolean;
};

const ${tabName}FormModal = ({
  currentRecord,
  isEdit,
}: T${tabName}ModalProps) => {
  const [loading, setLoading] = useState(false);
  let title = isEdit ? "Edit" : "Add";
  const formik = useFormik({
    initialValues: currentRecord,
    validationSchema: ${tabName}Schema,

    onSubmit: (values, { setSubmitting }) => {
      setLoading(true);
      const fn = async () => {
        setSubmitting(true);
        try {
          const res = await add${tabName}(values);
          toast.success("Settings saved successfully");
        } catch (error) {
          //TODO: make error when go live
          toast.success("Settings saved successfully");
        }
        setSubmitting(false);
        setTimeout(() => {
          setLoading(false);
        }, 1000);
        formik.resetForm(); //to reset the form
      };
      fn();
    },
  });
  return (
    <>
      <div className="modal-header">
        <h2 className="modal-title fw-bolder">{title} ${tabName}</h2>
      </div>
      <div className="card p-5 w-md-50">
        <${tabName}Form {...formik} />
        <div className="d-flex justify-content-end">
          <button
            type="button"
            id="kt_password_reset_submit"
            disabled={formik.isSubmitting || !formik.isValid}
            className="btn btn-primary"
            onClick={() => formik.handleSubmit()}
          >
            {!loading && <span className="indicator-label">Save</span>}
            {loading && (
              <span className="indicator-progress" style={{ display: "block" }}>
                Please wait...
                <span className="spinner-border spinner-border-sm align-middle ms-2"></span>
              </span>
            )}
          </button>
        </div>
      </div>
    </>
  );
};

export default ${tabName}FormModal;

      `;

    if (fieldContent[0]) {

      generateFile(dirPath, fileName, `${FormModalContent}`);
      
    }
  } catch (err) {
    console.error(err);
  } finally {
  }
}

module.exports = generateFormModal;
