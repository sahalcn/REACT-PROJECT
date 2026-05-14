import React from "react";
import * as Yup from "yup";
import { useFormik } from "formik";

function RegisterFx() {
  const formik = useFormik({
    initialValues: {
      name: "",
      age: "",
      email: "",
      password: "",
    },

    validationSchema: Yup.object({
      name: Yup.string().required("Name is required"),
      age: Yup.number()
        .required("Age is required")
        .positive("Age must be positive"),
      email: Yup.string()
        .email("Invalid email")
        .required("Email is required"),
      password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Password is required"),
    }),

    onSubmit: (values) => {
      console.log("Form submitted", values);
    },
  });

  return (
    <form onSubmit={formik.handleSubmit}>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
        <div>
          <h1 style={{ background: "white", padding: "10px", textAlign: "center" }}>
            Registration Form
          </h1>

          {/* Name */}
          <div>
            <label>Name :</label><br />
            <input
              type="text"
              name="name"
              placeholder="Enter the name"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.name}
            />
            {formik.touched.name && formik.errors.name && (
              <div style={{ color: "red" }}>{formik.errors.name}</div>
            )}
          </div><br />

          {/* Age */}
          <div>
            <label>Age :</label><br />
            <input
              type="number"
              name="age"
              placeholder="Enter the age"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.age}
            />
            {formik.touched.age && formik.errors.age && (
              <div style={{ color: "red" }}>{formik.errors.age}</div>
            )}
          </div><br />

          {/* Email */}
          <div>
            <label>Email :</label><br />
            <input
              type="email"
              name="email"
              placeholder="Enter the email"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.email}
            />
            {formik.touched.email && formik.errors.email && (
              <div style={{ color: "red" }}>{formik.errors.email}</div>
            )}
          </div><br />

          {/* Password */}
          <div>
            <label>Password :</label><br />
            <input
              type="password"
              name="password"
              placeholder="Enter password"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.password}
            />
            {formik.touched.password && formik.errors.password && (
              <div style={{ color: "red" }}>{formik.errors.password}</div>
            )}
          </div><br />

          <button type="submit">Submit</button>
        </div>
      </div>
    </form>
  );
}

export default RegisterFx;
