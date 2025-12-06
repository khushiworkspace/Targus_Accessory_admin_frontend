export type TImageGridProps = {
    images: any[];
    handleDelete: Function;
    showDeleteButton?: boolean;
    showCheckbox?: boolean;
    isLoading?: boolean;
    handleImageSelect?: Function;
    name?: string;
    preSelected?: number;
  };