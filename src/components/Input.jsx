/* eslint-disable react/prop-types */
const Input = ({ value, handleChange, hint, status, children, ...rest }) => {
  return (
    <div className="input">
      <label htmlFor="input" aria-hidden="true">
        {hint}
      </label>
      <input
        type="text"
        id="input"
        value={value}
        onChange={handleChange}
        className={status ? `is-${status}` : ''}
        autoComplete="off"
        autoCapitalize="off"
        spellCheck="false"
        {...rest}
      />
      {children}
    </div>
  );
};

export default Input;
