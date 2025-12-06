export type TPermissionPromptProps = {
    title: string;
    message: string;
    image?:string
    onCancel?: () => void;
    onConfirm?: () => void;
    moduleName?:string

}