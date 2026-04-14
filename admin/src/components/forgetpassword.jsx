import axios from "axios";
import { useFormik } from "formik";
import * as Yup from "yup";
import { errorHandler, setItem } from "../utils/helper";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { BACKEND_URL_ADMIN } from "../config/ApiConfig";

export default function Login() {
  const navigate = useNavigate(); // Agar ek page se dusre page pe jana hai to useNavigate() use hota hai

  const formik = useFormik({
    initialValues: {
      email: "",
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .email("Invalid email address")
        .required("Email is required"),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      try {
        const res = await axios.post(`${BACKEND_URL_ADMIN}/forgetpassword`, values);
        if (res?.data?.status) {

          setItem("email", values.email)

          toast.success(res?.data?.message || "Otp sent to your email!");

          setTimeout(() => {
            navigate("/verifyotp");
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
                  <h4>ForgotPassword</h4>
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
                     <button
                      type="submit"
                      className="btn btn-primary btn-flat m-b-30 m-t-30"
                     >
                      Send Otp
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
