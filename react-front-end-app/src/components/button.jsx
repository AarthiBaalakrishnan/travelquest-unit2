import "../styles/Button.css";

function Button({children, onClick, type = "button", disabled = false}) {
    return(
        <button className="button"
                type={type}
                onClick={onClick}
                disabled={disabled}
        >
            {children}
        </button>
    );
}
export default Button;