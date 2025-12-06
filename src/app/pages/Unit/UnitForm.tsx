import clsx from "clsx";
import Select from "../../../components/CustomSelect";
import { useState } from "react";
import { TOptionType } from "../../../types/CustomSelect";
import { TagBox, TagBoxItem } from "../../../components/TagBox";

export type TUnit = {
  languageCode: string;
  languageName: string;
  languageNativeName: string;
  name: string;
  regions: any;
  supportedValues: any;
  status: any;
};

type TUnitFormProp = {
  errors: any;
  isSubmitting: boolean;
  touched: any;
  getFieldProps: Function;
};

const OptionsStatus: TOptionType<string>[] = [
  { value: "active", label: "Active" },
  { value: "Inactive", label: "Inactive" },
];

const UnitForm = ({
  errors,
  isSubmitting,
  touched,
  getFieldProps,
}: TUnitFormProp) => {
  const [optionsStatus, setOptionStatus] = useState<TOptionType<string>>({
    value: "active",
    label: "Active",
  });
  const [tags, setTags] = useState<TagBoxItem[]>([]);
  const handleNewTag = (tagName: string) => {
    const newTag: TagBoxItem = {
      name: tagName,
      id: Date.now(), // generate a unique ID for the new tag
    };
    setTags([...tags, newTag]); // add the new tag to the list of tags
  };

  const handleDeleteTag = (tag: TagBoxItem, index: number) => {
    const newTags = [...tags];
    newTags.splice(index, 1); // remove the tag at the specified index
    setTags(newTags); // update the state with the new list of tags
  };
  return (
    <>
      <div className="mb-3">
        <label
          htmlFor="name"
          className="form-label fs-6 fw-bolder text-dark required"
        >
          Name
        </label>
        <input
          type="text"
          id="name"
          placeholder="Name"
          disabled={isSubmitting}
          {...getFieldProps("name")}
          className={clsx(
            "form-control bg-transparent",
            { "is-invalid": touched.name && errors.name },
            {
              "is-valid": touched.name && !errors.name,
            }
          )}
        />
        {errors.name && touched.name && (
          <div className="text-danger">{errors.name}</div>
        )}
      </div>

      <div className="mb-3">
        <label
          htmlFor="name"
          className="form-label fs-6 fw-bolder text-dark required"
        >
          Regions
        </label>
        <TagBox
          tags={tags}
          handleNew={handleNewTag}
          handleDelete={handleDeleteTag}
          placeholder={"Regions"}
        />
      </div>
      <div className="mb-3">
        <label
          htmlFor="name"
          className="form-label fs-6 fw-bolder text-dark required"
        >
          Supported Values
        </label>
        <input
          type="text"
          id="languageNativeName"
          placeholder="Language Native Name"
          disabled={isSubmitting}
          {...getFieldProps("languageNativeName")}
          className={clsx(
            "form-control bg-transparent",
            {
              "is-invalid":
                touched.languageNativeName && errors.languageNativeName,
            },
            {
              "is-valid":
                touched.languageNativeName && !errors.languageNativeName,
            }
          )}
        />
        {errors.languageNativeName && touched.languageNativeName && (
          <div className="text-danger">{errors.languageNativeName}</div>
        )}
      </div>

      <div className="mb-3">
        <label htmlFor="name" className="form-label fs-6 fw-bolder text-dark">
          Status{" "}
        </label>
        <Select
          value={optionsStatus}
          name="Select status"
          onChange={(v: any) => {
            setOptionStatus(v);
            //setFieldValue("status", v);
          }}
          options={OptionsStatus}
        />
      </div>
    </>
  );
};

export default UnitForm;
