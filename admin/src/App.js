import { ToastContainer } from "react-toastify";
import Dashboard from "./components/Dashboard";
import User from "./components/User/User";
import Login from "./components/Login";
import Forgetpassword from "./components/forgetpassword";
import Verifyotp from "./components/verifyotp";
import ResetPassword from "./components/resetPassword";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Category from "./components/category/category"
import AddCategory from "./components/category/addcategory"
import EditCategory from "./components/category/editcategory"
import Product from "./components/Prodect/Prodect"
import AdminProfile from "./components/Adminprofile/adminProfile";
import AddProdect from "./components/Prodect/addProdect";
import EditProdect from "./components/Prodect/editprodect";
import Order from "./components/Order/Order";
import AddOrder from "./components/Order/addOrder";
import EditOrder from "./components/Order/editOrder";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/user" element={<User />} />
          <Route path="/forgetpassword" element={<Forgetpassword />} />
          <Route path="/resetPassword" element={<ResetPassword />} />
          <Route path="/verifyotp" element={<Verifyotp />} />

          <Route path="/getcategoryList" element={<Category />} />
          <Route path="/addCategory" element={<AddCategory />} />
          <Route path="/editCategory" element={<EditCategory />} />

          <Route path="/prodectList" element={<Product />} />
          <Route path="/addprodect" element={<AddProdect />}/>
          <Route path="/editprodect" element={<EditProdect />}/>
          <Route path="/orderList" element={<Order />} />
          <Route path="/addOrder" element={<AddOrder />} />
          <Route path="/editOrder" element={<EditOrder />} />
          
          
          <Route path="/adminprofile" element={<AdminProfile />}/>

        </Routes>
      </BrowserRouter>
      <ToastContainer theme="dark" position="top-right" autoClose={2000} />
    </>
  );
}

export default App;






























// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useFormik } from "formik";
// import * as Yup from "yup";
// import { errorHandler, getItem } from "../../utils/helper";
// import { toast } from "react-toastify";
// import { useNavigate } from "react-router-dom";
// import { BACKEND_URL_ADMIN } from "../../config/ApiConfig";

// export default function AddProduct() {
//     const navigate = useNavigate();
//     const [category, setCategory] = useState([]);

//     useEffect(() => {
//         fetchCategory();
//     }, []);

//     // To get all Category
//     const fetchCategory = async () => {
//         try {
//             const token = getItem("token");

//             const res = await axios.post(
//                ` ${BACKEND_URL_ADMIN}/Category/getcategoryList`,
//                 {},
//                 {
//                     headers: {
//                         Authorization: `Bearer ${token}`,
//                     },
//                 }
//             );

//             setCategory(res?.data?.categoryList);
//         } catch (error) {
//             errorHandler(error);
//         }
//     };

//     const formik = useFormik({
//         initialValues: {
//             name: "",
//             price: "",
//             description: "",
//             category_id: "",
//         },
//         validationSchema: Yup.object({
//             name: Yup.string().required("Name is required"),
//             price: Yup.number().required("Price is required"),
//             description: Yup.string().required("Description is required"),
//             category_id: Yup.string().required("Category is required"),
//         }),
//         onSubmit: async (values, { setSubmitting }) => {
//             try {
//                 const token = getItem("token");

//                 const res = await axios.post(`${BACKEND_URL_ADMIN}product/addprodect`, values,
//                     {
//                         headers: {
//                             Authorization: `Bearer ${token}`,
//                         },
//                     }
//                 );

//                 if (res?.data?.status) {

//                     toast.success(res?.data?.message || "Product Added Successfully!");

//                     setTimeout(() => {
//                         navigate("/getProductlist");
//                     }, 1000);
//                 }
//             } catch (error) {
//                 errorHandler(error);
//             } finally {
//                 setSubmitting(false);
//             }
//         },
//     });

//     return (
//         <div id="main-wrapper">
//             <div className="unix-login">
//                 <div className="container-fluid">
//                     <div className="row justify-content-center">
//                         <div className="col-lg-4">
//                             <div className="login-content card">
//                                 <div className="login-form">
//                                     <h4>Add Product</h4>
//                                     <form onSubmit={formik.handleSubmit}>
//                                         <div className="form-group">
//                                             <label>Product Name</label>
//                                             <input
//                                                 type="text"
//                                                 name="name"
//                                                 className={`form-control ${formik.touched.name && formik.errors.name
//                                                     ? "is-invalid"
//                                                     : ""
//                                                     }`}
//                                                 placeholder="Name"
//                                                 value={formik.values.name}
//                                                 onChange={formik.handleChange}
//                                                 onBlur={formik.handleBlur}
//                                             />
//                                             {formik.touched.name && formik.errors.name ? (
//                                                 <div className="invalid-feedback">
//                                                     {formik.errors.name}
//                                                 </div>
//                                             ) : null}
//                                         </div>
//                                         <div className="form-group">
//                                             <label>Price</label>
//                                             <input
//                                                 type="text"
//                                                 name="price"
//                                                 className={`form-control ${formik.touched.price && formik.errors.price
//                                                     ? "is-invalid"
//                                                     : ""
//                                                     }`}
//                                                 placeholder="Price"
//                                                 value={formik.values.price}
//                                                 onChange={formik.handleChange}
//                                                 onBlur={formik.handleBlur}
//                                             />
//                                             {formik.touched.price && formik.errors.price ? (
//                                                 <div className="invalid-feedback">
//                                                     {formik.errors.price}
//                                                 </div>
//                                             ) : null}
//                                         </div>
//                                         <div className="form-group">
//                                             <label>Description</label>
//                                             <input
//                                                 type="text"
//                                                 name="description"
//                                                 className={`form-control ${formik.touched.description && formik.errors.description
//                                                     ? "is-invalid"
//                                                     : ""
//                                                     }`}
//                                                 placeholder="Description"
//                                                 value={formik.values.description}
//                                                 onChange={formik.handleChange}
//                                                 onBlur={formik.handleBlur}
//                                             />
//                                             {formik.touched.description && formik.errors.description ? (
//                                                 <div className="invalid-feedback">
//                                                     {formik.errors.description}
//                                                 </div>
//                                             ) : null}
//                                         </div>
//                                         <div className="form-group">
//                                             <label>Category</label>
//                                             <select
//                                                 name="category_id"
//                                                 className={`form-control ${formik.touched.category_id && formik.errors.category_id
//                                                     ? "is-invalid"
//                                                     : ""
//                                                     }`}
//                                                 value={formik.values.category_id}
//                                                 onChange={formik.handleChange}
//                                                 onBlur={formik.handleBlur}
//                                             >
//                                                 <option value="">Select Category</option>
//                                                 {category?.map((cat, i) => (
//                                                     <option value={cat?._id} key={i}>{cat?.name}</option>
//                                                 ))}
//                                             </select>

//                                             {formik.touched.category_id && formik.errors.category_id && (
//                                                 <div className="invalid-feedback">
//                                                     {formik.errors.category_id}
//                                                 </div>
//                                             )}
//                                         </div>
//                                         <button
//                                             type="submit"
//                                             className="btn btn-primary btn-flat m-b-30 m-t-30"
//                                         >
//                                             Add
//                                         </button>
//                                     </form>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// }
