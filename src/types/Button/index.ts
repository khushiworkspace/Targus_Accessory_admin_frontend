export type TButtonProps = {
    variant?: "primary" | "secondary" | "light-primary" | "light"| "danger" | "success";
    className?: string;
    children?: React.ReactNode;
    disabled?:boolean;
    size?:string;
    handleButtonClick?: ()=> void;
}