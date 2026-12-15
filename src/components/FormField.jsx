import "../styles/Forms.css";

function FormField({
    label,
    name,
    type = "text",
    value,
    onChange,
    options = [],
    required = false,
    minLength
}) {
    return (
        <div className="form-field">
            <label htmlFor={name}>
                {label}
                </label>
            {type === "select" ? (
                <select
                    id={name}
                    name={name}
                    value={value}
                    onChange={(event) => onChange(event.target.value)}
                    required={required}>
                    {options.map((option) => (
                        <option
                            key={option.value}
                            value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
            ) : type === "checkbox" ? (
                <input
                    id={name}
                    name={name}
                    type="checkbox"
                    checked={Boolean(value)}
                    onChange={(event) => onChange(event.target.checked)}
                    />
            ) : (
                <input
                id={name}
                name={name}
                type={type}
                value={value}
                onChange={(event) => onChange(event.target.value)}
                required={required}
                minLength={minLength}
                />
            )}
        </div>
    );
}

export default FormField;