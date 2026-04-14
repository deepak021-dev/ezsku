import React, { useEffect } from "react";
import axios from "axios";
import { useFormik } from "formik";
import * as Yup from "yup";
import { errorHandler, getItem } from "../../utils/helper";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { BACKEND_URL_ADMIN } from "../../config/ApiConfig";
import Layout from "../Layout/Layout";

export default function EditCategory() {
    const navigate = useNavigate();

    useEffect(() => {
        const categoryId = getItem("category_id")
        // console.log(categoryId)

        if (!categoryId) {
            navigate("/getCategorylist")
        } else {
            fetchCategory(categoryId)
        }
    }, []);

    const fetchCategory = async (id) => {
        try {
            const token = getItem("token");

            const res = await axios.post(
                `${BACKEND_URL_ADMIN}/Category/getOneCategory`,
                { id },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );


            const data = res.data.oneCategory;

            formik.setValues({
                category_id: data._id,
                name: data.name,
                category_image: data.category_image
            })



        } catch (error) {
            errorHandler(error);
        }
    };



    const formik = useFormik({
        initialValues: {
            category_id: "",
            name: "",
            category_image: null,
        },
        validationSchema: Yup.object({
            name: Yup.string().required("Name is required"),
        }),
        onSubmit: async (values, { setSubmitting }) => {
            try {
                const token = getItem("token");

                const formData = new FormData();
                formData.append("category_id", values.category_id);
                formData.append("name", values.name);
                formData.append("category_image", values.category_image);
                
                const res = await axios.post(
                    `${BACKEND_URL_ADMIN}/category/editCategory`, formData,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                            'Content-Type': 'multipart/form-data'
                        },
                    }
                );

                if (res?.data?.status) {

                    toast.success(res?.data?.message || "Category Edited Successfully!");
                    console.log(values);
                    setTimeout(() => {
                    navigate("/getcategoryList");
                    }, 1000);
                   
                }
                console.log(values);
            } catch (error) {
                errorHandler(error);
            } finally {
                setSubmitting(false);
            }
        },
    });

    return (
        <Layout>
            <div id="main-wrapper">
                <div className="unix-login">
                    <div className="container-fluid">
                        <div className="row justify-content-center">
                            <div className="col-lg-4">
                                <div className="login-content card">
                                    <div className="login-form">
                                        <h4>Edit Category</h4>
                                        <form onSubmit={formik.handleSubmit}>
                                            <div className="form-group">
                                                <label>Category Name</label>
                                                <input
                                                    type="text"
                                                    name="name"
                                                    className={`form-control ${formik.touched.name && formik.errors.name
                                                        ? "is-invalid"
                                                        : ""
                                                        }`}
                                                    placeholder="Name"
                                                    value={formik.values.name}
                                                    onChange={formik.handleChange}
                                                    onBlur={formik.handleBlur}
                                                />
                                                {formik.touched.name && formik.errors.name ? (
                                                    <div className="invalid-feedback">
                                                        {formik.errors.name}
                                                    </div>
                                                ) : null}
                                            </div>
                                            <div className="form-group">
                                                <label>Upload Image</label>
                                                <input
                                                    type="file"
                                                    name="category_image"
                                                    className={`form-control ${formik.touched.category_image && formik.errors.category_image
                                                        ? "is-invalid"
                                                        : ""
                                                        }`}
                                                    onChange={(e) => {
                                                        formik.setFieldValue("category_image", e.target.files[0]);
                                                    }}
                                                />
                                                {formik.touched.category_image && formik.errors.category_image ? (
                                                    <div className="invalid-feedback">
                                                        {formik.errors.category_image}
                                                    </div>
                                                ) : null}
                                            </div>
                                            <button
                                                type="submit"
                                                className="btn btn-primary btn-flat m-b-30 m-t-30"
                                            >
                                                Edit
                                            </button>
                                        </form>

                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}