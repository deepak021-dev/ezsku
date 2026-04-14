import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { toast } from "react-toastify";
import { BACKEND_URL_ADMIN } from "../config/ApiConfig";
import { setItem, errorHandler } from "../utils/helper";

export default function Login() {
  const navigate = useNavigate();

  // Formik & Yup setup
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .email("Invalid email address")
        .required("Email is required"),
      password: Yup.string().required("Password is required"),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      try {
        const res = await axios.post(`${BACKEND_URL_ADMIN}/login`, values);
        if (res?.data?.status) {

          setItem("token", res?.data?.token);

          toast.success(res?.data?.message || "Logged In Successfully!");

          setTimeout(() => {
            navigate("/dashboard");
          }, 1000);
        }
      } catch (error) {
        errorHandler(error);
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <div id="main-wrapper">
      <div className="unix-login">
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-lg-4">
              <div className="login-content card">
                <div className="login-form">
                  <h4>Login</h4>
                  <form onSubmit={formik.handleSubmit}>
                    <div className="form-group">
                      <label>Email address</label>
                      <input
                        type="email"
                        name="email"
                        className={`form-control ${formik.touched.email && formik.errors.email
                            ? "is-invalid"
                            : ""
                          }`}
                        placeholder="Email"
                        value={formik.values.email}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                      />
                      {formik.touched.email && formik.errors.email ? (
                        <div className="invalid-feedback">
                          {formik.errors.email}
                        </div>
                      ) : null}
                    </div>

                    <div className="form-group">
                      <label>Password</label>
                      <input
                        type="password"
                        name="password"
                        className={`form-control ${formik.touched.password && formik.errors.password
                            ? "is-invalid"
                            : ""
                          }`}
                        placeholder="Password"
                        value={formik.values.password}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                      />
                      {formik.touched.password && formik.errors.password ? (
                        <div className="invalid-feedback">
                          {formik.errors.password}
                        </div>
                      ) : null}
                    </div>

                    <div className="checkbox">
                      <label>
                        <input type="checkbox" /> Remember Me
                      </label>
                      <label className="pull-right">
                        <Link to="/forgetpassword">Forgotten Password?</Link>
                      </label>
                    </div>

                    <button
                      type="submit"
                      className="btn btn-primary btn-flat m-b-30 m-t-30"
                      disabled={formik.isSubmitting}
                    >
                      {formik.isSubmitting ? "Signing in..." : "Sign in"}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}















// import React, { useState } from "react";
// import axios from "axios";
// import { errorHandler, setItem } from "../utils/helper";
// import { toast } from "react-toastify";
// import { Link, useNavigate } from "react-router-dom";
// import { BACKEND_URL_ADMIN } from "../config/ApiConfig";

// export default function Login() {
//   const navigate = useNavigate(); // Agar ek page se dusre page pe jana hai to useNavigate() use hota hai
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   // Handles Form's Submit Event
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const formData = {
//       email,
//       password,
//     };

//     try {
//       const res = await axios.post(`${BACKEND_URL_ADMIN}/login`, formData);
//       if (res?.data?.status) {
//         setItem("token", res?.data?.access_token);
//         // SetItem => utiles/helper me react-secure-storage ki ek library use ki hai ye data ko encrpt karle store karegi, getItem => data get karne ke liye hota hai helper me check kar lena

//         toast.success(res?.data?.message || "Logged In Successfully!");
//         // toast => Library hai popup ke liye | success, error | use accordingly

//         setTimeout(() => {
//           navigate("/dashboard");
//         }, 1000);
//       }
//     } catch (error) {
//       // Global Error handler => Check in helper.js
//       errorHandler(error);
//     }
//   };

//   return (
//     <div id="main-wrapper">
//       <div className="unix-login">
//         <div className="container-fluid">
//           <div className="row justify-content-center">
//             <div className="col-lg-4">
//               <div className="login-content card">
//                 <div className="login-form">
//                   <h4>Login</h4>
//                   <form onSubmit={handleSubmit}>
//                     <div className="form-group">
//                       <label>Email address</label>
//                       <input
//                         type="email"
//                         className="form-control"
//                         placeholder="Email"
//                         onChange={(e) => {
//                           setEmail(e.target.value);
//                         }}
//                       />
//                     </div>
//                     <div className="form-group">
//                       <label>Password</label>
//                       <input
//                         type="password"
//                         className="form-control"
//                         placeholder="Password"
//                         onChange={(e) => {
//                           setPassword(e.target.value);
//                         }}
//                       />
//                     </div>
//                     <div className="checkbox">
//                       <label>
//                         <input type="checkbox" /> Remember Me
//                       </label>
//                       <label className="pull-right">
//                         <Link to="/forgetpassword">Forgotten Password?</Link>
//                       </label>
//                     </div>
//                     <button
//                       type="submit"
//                       className="btn btn-primary btn-flat m-b-30 m-t-30"
//                     >
//                       Sign in
//                     </button>
//                   </form>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
