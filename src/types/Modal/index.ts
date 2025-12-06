export type TModalComponentProps = {
  id?: string;
  onCancel?: () => void;
  children?: React.ReactNode;
  role?: string;
  show?: boolean;
  dataBackdrop?: string;
};
