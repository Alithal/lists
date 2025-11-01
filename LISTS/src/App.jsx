import React, { useState } from "react";
import "./App.css";

export default function RegisterForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    gender: "",
    terms: false,
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    setSuccess(false);
  };

  const validate = (data) => {
    const errs = {};
    if (!data.fullName.trim()) errs.fullName = "Full name is required.";
    if (!data.email.trim()) errs.email = "Email is required.";
    else {
         const re = /\S+@\S+\.\S+/;
      if (!re.test(data.email)) errs.email = "Enter a valid email.";
    }
    if (!data.password) errs.password = "Password is required.";
    else if (data.password.length < 6)
      errs.password = "Password must be at least 6 characters.";
    if (data.password !== data.confirmPassword)
      errs.confirmPassword = "Passwords do not match.";
    if (!data.gender) errs.gender = "Please select a gender.";
    if (!data.terms) errs.terms = "You must accept the terms.";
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
        <h2 className="title">Register</h2>

        <input
          className="input"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          placeholder="Full name"
        />
        {errors.fullName && <div className="error">{errors.fullName}</div>}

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

        <input
          className="input"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          placeholder="Confirm Password"
          type="password"
        />
        {errors.confirmPassword && (
          <div className="error">{errors.confirmPassword}</div>
        )}

        <div className="gender-group">
          <label>
            <input
              type="radio"
              name="gender"
              value="female"
              checked={formData.gender === "female"}
              onChange={handleChange}
            />{" "}
            Female
          </label>
          <label>
            <input
              type="radio"
              name="gender"
              value="male"
              checked={formData.gender === "male"}
              onChange={handleChange}
            />{" "}
            Male
          </label>
          <label>
            <input
              type="radio"
              name="gender"
              value="other"
              checked={formData.gender === "other"}
              onChange={handleChange}
            />{" "}
            Other
          </label>
        </div>
        {errors.gender && <div className="error">{errors.gender}</div>}

        <label className="terms">
          <input
            type="checkbox"
            name="terms"
            checked={formData.terms}
            onChange={handleChange}
          />{" "}
          Accept terms
        </label>
        {errors.terms && <div className="error">{errors.terms}</div>}

        <button className="button" type="submit">
          Register
        </button>

        {success && <div className="success">Registration successful!</div>}
      </form>
    </div>
  );
}