
export type TPermissionDeniedProps = {
    title: string;
    text: string;
    image?:string;
    isModal?:boolean
    closeIcon?:boolean
    buttonText?: string;
    handleButtonClick?: () => void;
    onCancel?:Function
  }