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
            otp: "",
        },
        validationSchema: Yup.object({
            otp: Yup.string().required("otp is required"),
        }),
        onSubmit: async (values, { setSubmitting }) => {
            try {
                const res = await axios.post(`${BACKEND_URL_ADMIN}/verifyotp`, {otp: values.otp, email});
                if (res?.data?.status) {


                    toast.success(res?.data?.message || "Otp Verify Successfully!");

                    setTimeout(() => {
                        navigate("/Resetpassword");
                    }, 1000);
                }
            } catch (error) {
                errorHandler(error);
            } finally {
                setSubmitting(false);
            }
        },
    });


    const handleResendOtp = async () => {

        try {
            const res = await axios.post(`${BACKEND_URL_ADMIN}/resendotp`, { email });
            if (res?.data?.status) {

                toast.success(res?.data?.message || "otp Resend Successfully!");
                // toast => Ly/nibrary hai popup ke liye | success, error | use accordingly

                setTimeout(() => {
                    // navigate("/");
                }, 1000);
            }
        } catch (error) {
            // Global Error handler => Check in helper.js
            errorHandler(error);
        }
    };

    return (
        <div id="main-wrapper">
            <div className="unix-login">
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-lg-4">
                            <div className="login-content card">
                                <div className="login-form">
                                    <h4>verifyotp</h4>
                                    <form onSubmit={formik.handleSubmit}>
                                        <div className="form-group">
                                            <label>otp</label>
                                            <input
                                                type="number"
                                                name="otp"
                                                className={`form-control ${formik.touched.otp && formik.errors.otp
                                                    ? "is-invalid"
                                                    : ""
                                                    }`}
                                                placeholder="Otp"
                                                value={formik.values.otp}
                                                onChange={formik.handleChange}
                                                onBlur={formik.handleBlur}
                                            />
                                            {formik.touched.otp && formik.errors.otp ? (
                                                <div className="invalid-feedback">
                                                    {formik.errors.otp}
                                                </div>
                                            ) : null}
                                        </div>
                                        <div className="checkbox">
                                            <button
                                                type="button"
                                                onClick={handleResendOtp}
                                                className="btn btn-link pull-right p-0"
                                            >
                                                Resend OTP?
                                            </button>
                                        </div>

                                        <button
                                            type="submit"
                                            className="btn btn-primary btn-flat m-b-30 m-t-30"
                                        >
                                            verify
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
