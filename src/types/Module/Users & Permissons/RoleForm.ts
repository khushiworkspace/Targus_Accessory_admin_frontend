import { TModule } from "./RoleFormModal";

export type TRoleProps = {
  values: {
    permissions: TModule[];
  };
  isSubmitting: boolean;
  handleChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  getFieldProps: (name: string) => {
    value: any;
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    onBlur: (event: React.FocusEvent<HTMLInputElement>) => void;
  };
  touched?: {
    roleName?: boolean;
  };
  errors?: {
    roleName?: string;
  };
};
