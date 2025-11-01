import React, { useState } from "react";
import "./App.css";

export default function LoginForm() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    setSuccess(false);
  };

  const validate = (data) => {
    const errs = {};
    if (!data.email.trim()) errs.email = "Email is required.";
    else {
      const re = /\S+@\S+\.\S+/;
      if (!re.test(data.email)) errs.email = "Enter a valid email.";
    }
    if (!data.password) errs.password = "Password is required.";
    else if (data.password.length < 6)
      errs.password = "Password must be at least 6 characters.";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validation = validate(formData);
    setErrors(validation);
    if (Object.keys(validation).length === 0) {
      setSuccess(true);
      console.log("Submitted:", formData);
    } else {
      setSuccess(false);
    }
  };

  return (
    <div className="container">
      <form className="form" onSubmit={handleSubmit} noValidate>
        <h2 className="title">Authorization</h2>

        <input
          className="input"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
          type="email"
        />
        {errors.email && <div className="error">{errors.email}</div>}

        <input
          className="input"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Password"
          type="password"
        />
        {errors.password && <div className="error">{errors.password}</div>}

        <button className="button" type="submit">
          Login
        </button>

        {success && <div className="success">Login successful!</div>}
      </form>
    </div>
  );
}
