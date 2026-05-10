

const Button = ({
    children,
    outline = false,
    className = "",
  }) => {
    return (
      <button
        className={`
        px-6 py-3 rounded-xl font-medium transition-all duration-300
        ${
          outline
            ? "border border-white/40 hover:bg-white hover:text-black"
            : "bg-white text-black hover:scale-105"
        }
        ${className}
        `}
      >
        {children}
      </button>
    );
  };
  
  export default Button;