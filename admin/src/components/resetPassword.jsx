import React, { useEffect, useState } from "react";
import axios from "axios";
import { useFormik } from "formik";
import * as Yup from "yup";
import { errorHandler, getItem } from "../utils/helper";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { BACKEND_URL_ADMIN } from "../config/ApiConfig";

export default function Login() {
    const navigate = useNavigate(); // Agar ek page se dusre page pe jana hai to useNavigate() use hota hai
    const [email, setEmail] = useState("");

    useEffect(() => {
        const mail = getItem('email')
        if (!mail) navigate('/')
        setEmail(mail)
    }, [navigate])
    // Formik & Yup setup
    const formik = useFormik({
        initialValues: {
            password: "",
            confirmPassword: "",
        },
        validationSchema: Yup.object({
            password: Yup.string().required("Password is required"),
            confirmPassword: Yup.string().required("Confirm Password is required"),
        }),
        onSubmit: async (values, { setSubmitting }) => {
            try {
                const res = await axios.post(`${BACKEND_URL_ADMIN}/resetPassword`,
                    {
                        password: values.password,
                        confirmPassword: values.confirmPassword,
                        email,
                    });
                if (res?.data?.status) {
                    toast.success(res?.data?.message || "ResetPassword Is  Successfully!");

                    setTimeout(() => {
                        navigate("/");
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
                                    <h4>ResetPassword</h4>
                                    <form onSubmit={formik.handleSubmit}>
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
                                            <label>confirmPassword</label>
                                            <input
                                                type="Password"
                                                name="confirmPassword"
                                                className={`form-control ${formik.touched.confirmPassword && formik.errors.confirmPassword
                                                    ? "is-invalid"
                                                    : ""
                                                    }`}
                                                placeholder="confirmPassword"
                                                value={formik.values.confirmPassword}
                                                onChange={formik.handleChange}
                                                onBlur={formik.handleBlur}
                                            />
                                            {formik.touched.confirmPassword && formik.errors.confirmPassword ? (
                                                <div className="invalid-feedback">
                                                    {formik.errors.confirmPassword}
                                                </div>
                                            ) : null}

                                        </div>
                                        <button
                                            type="submit"
                                            className="btn btn-primary btn-flat m-b-30 m-t-30"
                                        >
                                            Verify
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
