import { TagBoxItem } from "../../../components/TagBox";

export type TSubCategoryConfig = {
    handleGet?: (url: string) => void;
    handleReset?: () => void;
    fields?: any;
    loading?: boolean;
    mounted?: boolean;
    handleAdd?: (url: string, id: number) => void;
    handleEdit?: (url: string, id: number) => void;
    mountedChange?: () => void;
    loadingMessage?: string;
    handleChange?: () => void;
    error?: boolean;
    errorComponent?: JSX.Element;
    isEdit: boolean;
  }; 
  export type TImage = {
    id: string;
    url: string;
    type: "uploaded" | "downloaded";
    file: File | null;
} 


export type TData ={
  name: string;
}
export type TFilteredAttribute = {
  attributeName: string;
  value: TData[];
}
  export type TSubCategoryFormData = {
    subcategoryName: string;
    supportedAttributes: TSupportedValue[]; 
    notes:TagBoxItem[];
    description: string;
    subcategoryImage: { subcategoryImage: string; subcategoryImageURL: string }[];
    compatibility: string[]; 
    images?:TImage[];
    subcategory?: TagBoxItem[];
    categoryName?:string;
    filteredAttribute:string[];
    filteredAttributesWithValue:TFilteredAttribute[];
    isProductSubcategory:boolean;
    isShowFit:boolean
    _id?: any;
    
  }
  export type TSubCategoryPayload = {
    subcategoryName: string;
    supportedAttributes: string[]; 
    notes:TagBoxItem[];
    subcategoryImage: string;
    description: string;
    compatibility: string[]; 
    
  }
  export type TSupportedValue = {
    id: string;
    _id: string;
    attributeName:string;
  };