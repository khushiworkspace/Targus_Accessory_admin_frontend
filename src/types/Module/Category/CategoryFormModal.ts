import { TagBoxItem } from "../../../components/TagBox";

export type TCategoryModalProps = {
  isEdit: boolean;
};
export type TSubcategory = {
  _id: string;
};
export type TFormValues = {
  categoryName: string;
  subcategory: TSubcategory[];
  notes:TagBoxItem[];
};
export type TPayload = {
  categoryName: string;
  subcategory: string[];
  notes:TagBoxItem[];
};