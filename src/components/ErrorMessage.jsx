/* eslint-disable react/prop-types */
const ErrorMessage = ({ value }) => (
  <div className="message" role="status">
    شهری با «{value}» پیدا نشد (حساس به بزرگی و کوچکی حروف)
  </div>
);

export default ErrorMessage;