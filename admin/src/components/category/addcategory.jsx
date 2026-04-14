import axios from "axios";
import { useFormik } from "formik";
import * as Yup from "yup";
import { errorHandler, getItem } from "../../utils/helper";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { BACKEND_URL_ADMIN } from "../../config/ApiConfig";


export default function AddCategory(){
  const navigate = useNavigate();// Agar ek page se dusre page pe jana hai to useNavigate() use hota hai
  const formik = useFormik({
    initialValues: {
      name: "",
      category_image: null,
    },
    validationSchema: Yup.object({
      name: Yup.string().required("name is required"),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      try {
        const token = getItem("token");

        const formdata = new FormData();
        formdata.append("name", values.name);
        formdata.append("category_image", values.category_image);

        const res = await axios.post(`${BACKEND_URL_ADMIN}/Category/addCategory`, formdata,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'multipart/form-data'
            }
          }
        );

        if (res?.data?.status)

          toast.success(res?.data?.message || "Catgeory add Successfully!");

        setTimeout(() => {
          navigate("/getcategoryList");
        }, 1000);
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
                  <h4>AddCategory</h4>
                  <form onSubmit={formik.handleSubmit}>
                    <div className="form-group">
                      <label>add category</label>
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
                      <label>Image</label>
                      <input
                        type="file"
                        name="category_image"
                        className={`form-control ${formik.touched.category_image && formik.errors.category_image
                          ? "is-invalid"
                          : ""
                          }`}
                        onChange={(e)=> {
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


















