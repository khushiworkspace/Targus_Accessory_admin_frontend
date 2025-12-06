import React from "react";

import InputField from "../components/Input";

type TNameFormProp = {
  errors: any;
  isSubmitting: boolean;
  touched: any;
  getFieldProps: Function;
  setFieldValue: Function;
  values: any;
};

const NameForm = ({
  errors,
  isSubmitting,
  touched,
  getFieldProps,
  setFieldValue,
  values,
}: TNameFormProp) => {
  return (
    <div>
      <div>
        <InputField
          {...getFieldProps("id")}
          placeholder="Enter id"
          error={errors.id}
          onChange={(value: string) => setFieldValue("id", value)}
          value={values.id}
        />
      </div>

      <div>
        <InputField
          {...getFieldProps("email")}
          placeholder="Enter email"
          error={errors.email}
          onChange={(value: string) => setFieldValue("email", value)}
          value={values.email}
        />
      </div>

      <div>
        <InputField
          {...getFieldProps("created_at")}
          placeholder="Enter created_at"
          error={errors.created_at}
          onChange={(value: string) => setFieldValue("created_at", value)}
          value={values.created_at}
        />
      </div>
    </div>
  );
};

export default NameForm;
