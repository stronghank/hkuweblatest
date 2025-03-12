interface ButtonProps {
    children: React.ReactNode;
    onClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
    variant?: "primary" | "secondary";
    className?: string;
    disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({
    children,
    onClick,
    variant = "primary",
    className = "",
    disabled = false,
}) => {
    const baseStyles =
        "font-bold py-3 px-6 rounded-lg transition duration-300 shadow-lg hover:shadow-xl";

    const variantStyles = {
        primary: "bg-teal-600 hover:bg-teal-700 text-white",
        secondary: "bg-white hover:bg-gray-100 text-teal-800",
    };

    const buttonStyles = `${baseStyles} ${variantStyles[variant]} ${className}`;

    return (
        <button onClick={onClick} className={buttonStyles} disabled={disabled}>
            {children}
        </button>
    );
};

export default Button;
