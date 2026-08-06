import { useState } from "react";

function PasswordInput({ placeholder }) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="password">
      <input
        type={showPassword ? "text" : "password"}
        placeholder={placeholder}
      />

      <i
        className={
          showPassword
            ? "fa-regular fa-eye-slash"
            : "fa-regular fa-eye"
        }
        onClick={() => setShowPassword(!showPassword)}
      ></i>
    </div>
  );
}

export default PasswordInput;