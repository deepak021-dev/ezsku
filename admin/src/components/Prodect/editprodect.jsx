import React, { useEffect } from "react";
import axios from "axios";
import { useFormik } from "formik";
import * as Yup from "yup";
import { errorHandler, getItem } from "../../utils/helper";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { BACKEND_URL_ADMIN } from "../../config/ApiConfig";
import Layout from "../Layout/Layout";

export default function EditProduct() {
    const navigate = useNavigate();

    useEffect(() => {
        const productId = getItem("product_id")
        if (!productId) {
            navigate("/prodectList")
        } else {
            fetchProduct(productId)
        }
    }, []);

    const fetchProduct = async (id) => {
        try {
            const token = getItem("token");

            const res = await axios.post(
                `${BACKEND_URL_ADMIN}product/getOneProduct`,
                { id },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = res.data.oneProduct;

            formik.setValues({
                product_id: data._id,
                name: data.name,
                price: data.price,
                description: data.description,
                category_id: data.category_id?._id
            })

        } catch (error) {
            errorHandler(error);
        }
    };

    const formik = useFormik({
        initialValues: {
            product_id: "",
            name: "",
            price: "",
            description: "",
            category: "",
        },
        validationSchema: Yup.object({
            name: Yup.string().required("Name is required"),
        }),
        onSubmit: async (values, { setSubmitting }) => {
            try {
                const token = getItem("token");

                const res = await axios.post(
                    `${BACKEND_URL_ADMIN}product/editprodect`, values,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );


                if (res?.data?.status) {

                    toast.success(res?.data?.message || "Product Edited Successfully!");

                    setTimeout(() => {
                        navigate("/prodectList");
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
        <Layout>
            <div id="main-wrapper">
                <div className="unix-login">
                    <div className="container-fluid">
                        <div className="row justify-content-center">
                            <div className="col-lg-4">
                                <div className="login-content card">
                                    <div className="login-form">
                                        <h4>Edit Product</h4>
                                        <form onSubmit={formik.handleSubmit}>
                                            <div className="form-group">
                                                <label>Product Name</label>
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
                                                <label>Price</label>
                                                <input
                                                    type="text"
                                                    name="price"
                                                    className={`form-control ${formik.touched.price && formik.errors.price
                                                        ? "is-invalid"
                                                        : ""
                                                        }`}
                                                    placeholder="price"
                                                    value={formik.values.price}
                                                    onChange={formik.handleChange}
                                                    onBlur={formik.handleBlur}
                                                />
                                                {formik.touched.price && formik.errors.price ? (
                                                    <div className="invalid-feedback">
                                                        {formik.errors.price}
                                                    </div>
                                                ) : null}
                                            </div>
                                            <div className="form-group">
                                                <label>Description</label>
                                                <input
                                                    type="text"
                                                    name="description"
                                                    className={`form-control ${formik.touched.description && formik.errors.description
                                                        ? "is-invalid"
                                                        : ""
                                                        }`}
                                                    placeholder="description"
                                                    value={formik.values.description}
                                                    onChange={formik.handleChange}
                                                    onBlur={formik.handleBlur}
                                                />
                                                {formik.touched.description && formik.errors.description ? (
                                                    <div className="invalid-feedback">
                                                        {formik.errors.description}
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