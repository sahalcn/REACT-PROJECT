import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";

function Rsubmit() {
  const formik = useFormik({
    initialValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
      age: ""
    },

    validationSchema: Yup.object({
      fullName: Yup.string()
        .required("Full Name is required"),

      email: Yup.string()
        .email("Invalid email address")
        .required("Email is required"),

      password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Password is required"),

      confirmPassword: Yup.string()
        .oneOf([Yup.ref("password"), null], "Passwords must match")
        .required("Confirm Password is required"),

      age: Yup.number()
        .typeError("Age must be a number")
        .min(18, "Age must be 18 or above")
        .required("Age is required")
    }),

    onSubmit: (values) => {
      console.log("Form Data:", values);
      alert("Registration Successful!");
    }
  });

  return (
    <form onSubmit={formik.handleSubmit} style={{ width: "300px" }}>
      <h2>Register</h2>

      <input
        type="text"
        name="fullName"
        placeholder="Full Name"
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        value={formik.values.fullName}
      />
      {formik.touched.fullName && formik.errors.fullName && (
        <p>{formik.errors.fullName}</p>
      )}

      <input
        type="email"
        name="email"
        placeholder="Email"
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        value={formik.values.email}
      />
      {formik.touched.email && formik.errors.email && (
        <p>{formik.errors.email}</p>
      )}

      <input
        type="password"
        name="password"
        placeholder="Password"
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        value={formik.values.password}
      />
      {formik.touched.password && formik.errors.password && (
        <p>{formik.errors.password}</p>
      )}

      <input
        type="password"
        name="confirmPassword"
        placeholder="Confirm Password"
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        value={formik.values.confirmPassword}
      />
      {formik.touched.confirmPassword && formik.errors.confirmPassword && (
        <p>{formik.errors.confirmPassword}</p>
      )}

      <input
        type="number"
        name="age"
        placeholder="Age"
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        value={formik.values.age}
      />
      {formik.touched.age && formik.errors.age && (
        <p>{formik.errors.age}</p>
      )}

      <button type="submit">Register</button>
    </form>
  );
}

export default Rsubmit;
