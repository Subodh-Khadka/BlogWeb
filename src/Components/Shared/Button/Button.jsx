import { useNavigate } from "react-router-dom";

export default function Button({
    children,
    onClick,
    variant = "primary",
    className = "",
    type = "button",
    to,
  }) {
    const navigate = useNavigate();
    
    const base =
      "inline-flex items-center justify-center px-4 py-2 text-sm rounded-md font-medium transition";
  
    const variants = {
      primary: "bg-gray-900 text-white hover:bg-gray-800",
      secondary: "bg-gray-200 text-gray-900 hover:bg-gray-300",
      outline: "border border-gray-900 text-gray-900 hover:bg-gray-100",
      subtle: "text-gray-700 hover:text-gray-900",
    };

    const handleClick = (e) => {
      if (to) {
        navigate(to);
      }
      if (onClick) {
        onClick(e);
      }
    };
  
    return (
      <button
        type={type}
        onClick={handleClick}
        className={`${base} ${variants[variant]} ${className}`}
      >
        {children}
      </button>
    );
  }
  