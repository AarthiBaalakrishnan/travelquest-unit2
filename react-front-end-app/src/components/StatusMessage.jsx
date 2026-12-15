import "../styles/Forms.css";

function StatusMessage({ message, type = "success" }) {
    if (!message) {
        return null;
    }
    return (
        <p
            className={`status-message ${type}`}
            role={type === "error" ? "alert" : "status"}
            >
            {message}
        </p>
    );
}

export default StatusMessage;