/* eslint-disable react/prop-types */
const ErrorMessage = ({ value }) => (
  <div className="message" role="status">
    شهری با «{value}» شروع نمی‌شود (حساس به بزرگی و کوچکی حروف)
  </div>
);

export default ErrorMessage;
