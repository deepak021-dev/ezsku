import axios from "axios";
import { useFormik } from "formik";
import * as Yup from "yup";
import { errorHandler, setItem, getItem } from "../../utils/helper";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { BACKEND_URL_ADMIN } from "../../config/ApiConfig";
import { useState, useEffect } from "react";


export default function AddProdect() {
  const navigate = useNavigate();
  const [category, setCategory] = useState([]);

  useEffect(() => {
    fetchCategory();
  }, []);

  // To gett all users
  const fetchCategory = async () => {
    try {
      let Token = getItem("token")
      const res = await axios.post(`${BACKEND_URL_ADMIN}/Category/getcategoryList`, {}, {
        headers: {
          Authorization: `Bearer ${Token}`
        }
      });
      setCategory(res?.data?.categoryList || []);
    } catch (error) {
      errorHandler(error);
    }
  };

  const formik = useFormik({
    initialValues: {
      name: "",
      description: "",
      price: "",
      category: ""
    },
    validationSchema: Yup.object({
      name: Yup.string().required("name is required"),
      description: Yup.string().required("description is required"),
      price: Yup.string().required("price is required"),
      category: Yup.string().required("category is required"),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      try {
        let Token = getItem("token")

        const res = await axios.post(`${BACKEND_URL_ADMIN}/product/addprodect`, values ,
          {
            headers: {
              Authorization: `Bearer ${Token}`,
            },
          }
        );

        if (res?.data?.status) {

          toast.success(res?.data?.message || "Add product Successfully!");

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
    <div id="main-wrapper">
      <div className="unix-login">
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-lg-4">
              <div className="login-content card">
                <div className="login-form">
                  <h4>Add Prodect</h4>
                  <form onSubmit={formik.handleSubmit}>
                    <div className="form-group">
                      <label> Prodect Name</label>
                      <input
                        type="text"
                        name="name"
                        className={`form-control ${formik.touched.name && formik.errors.name
                          ? "is-invalid"
                          : ""
                          }`}
                        placeholder="name"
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
                      <label>description</label>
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
                    <div className="form-group">
                      <label>price</label>
                      <input
                        type=""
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
                      <label>Category</label>
                      <select
                        type="text"
                        name="category"
                        className={`form-control ${formik.touched.category && formik.errors.category
                          ? "is-invalid"
                          : ""
                          }`}
                        placeholder="category"
                        value={formik.values.category}
                        onChange={formik.handleChange}
                      >
                        <option value="">select Category</option>
                        {category?.map((cat, i) => (
                          <option value={cat?._id} key={i}>{cat?.name}</option>

                        ))}

                      </select>

                      {formik.touched.category && formik.errors.category ? (
                        <div className="invalid-feedback">
                          {formik.errors.category}
                        </div>
                      ) : null}
                    </div>

                    <button
                      type="submit"
                      className="btn btn-primary btn-flat m-b-30 m-t-30">
                      add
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

