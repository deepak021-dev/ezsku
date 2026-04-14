import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);


















































// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import Layout from "../Layout/Layout";
// import { BACKEND_URL_ADMIN, IMAGE_URL } from "../../config/ApiConfig";
// import { errorHandler, getItem } from "../../utils/helper";
// import { Link } from "react-router-dom";

// export default function Category() {
//   const [Category, setCategory] = useState([]);

//   useEffect(() => {
//     fetchCategory();
//   }, []);

//   // Get category list
//   const fetchCategory = async () => {
//     try {
//       const Token = getItem("token");
//       const res = await axios.post(`${BACKEND_URL_ADMIN}/Category/getcategoryList`,{},
//         {
//           headers: {
//             Authorization: `Bearer ${Token}`,
//           },
//         }
//       );
//       setCategory(res?.data?.categoryList || []);
//     } catch (error) {
//       errorHandler(error);
//     }
//   };

//   // Status change (Active / Inactive)
//   const handleStatusChange = async (categoryId, checked) => {
//     const newStatus = checked ? "active" : "inactive";

//     // Instant UI update
//     setCategory((prev) =>
//       prev.map((cat) =>
//         cat._id === categoryId ? {...cat, status: newStatus } : cat
//       )
//     );

//     try {
//       const Token = getItem("token");
//       await axios.post(
//         `${BACKEND_URL_ADMIN}/Category/Categorystatus`,
//         { id: categoryId, status: newStatus },
//         {
//           headers: {
//             Authorization: `Bearer ${Token}`,
//           },
//         }
//       );
//     } catch (error) {
//       errorHandler(error);
//       fetchCategory(); // rollback on error
//     }
//   };

 
//   return (
//     <Layout>
//       <div className="page-wrapper">
//         <div className="row page-titles">
//           <div className="col-md-5 align-self-center">
//             <h3 className="text-primary">Category Management</h3>
//           </div>
//           <div className="col-md-7 align-self-center">
//             <ol className="breadcrumb">
//               <li className="breadcrumb-item">
//                 <Link to="/">Dashboard</Link>
//               </li>
//               <li className="breadcrumb-item active">Category Management</li>
//             </ol>
//           </div>
//         </div>
//         <div className="container-fluid">
//           <div className="row">
//             <div className="col-12">
//               <div className="card">
//                 <div className="card-body">
//                   <div className="d-flex justify-content-between align-items-center mb-3">
//                     <h4 className="card-title mb-0">Category Listing</h4>
//                     <Link to="/addCategory">
//                       <button className="btn btn-primary">Add Category</button>
//                     </Link>
//                   </div>

//                   <div className="table-responsive m-t-40">
//                     <table className="table table-hover table-bordered">
//                       <thead>
//                         <tr>
//                           <th>S.NO</th>
//                           <th>Image</th>
//                           <th>Name</th>
//                           <th>Status</th>
//                           <th>Action</th>
//                         </tr>
//                       </thead>

//                       <tbody>
//                         {Category.length > 0 ? (
//                           Category.map((cat, index) => (
//                             <tr key={cat._id}>
//                               <td>{index + 1}</td>
//                               <td>
//                                 <img
//                                   width="50"
//                                   height="50"
//                                   src={`${IMAGE_URL}/${cat.category_image}`}
//                                   alt="category"
//                                 />
//                               </td>
//                               <td>{cat.name}</td>
//                               <td>
//                                 <div className="form-check form-switch d-flex align-items-center gap-2">
//                                   <input
//                                     className="form-check-input"
//                                     type="checkbox"
//                                     role="switch"
//                                     checked={cat.status === "active"}
//                                     onChange={(e) => handleStatusChange(cat._id, e.target.checked)}
//                                   />
//                                   <span className={cat.status === "active" ? "text-success fw-bold" : "text-danger fw-bold"}>
//                                     {cat.status === "active" ? "Active" : "Inactive"}
//                                   </span>
//                                 </div>
//                               </td>
//                               <td>
//                                 <Link to={`/editCategory/${cat._id}`}>
//                                   <button className="btn btn-primary">
//                                     <i
//                                       className="fa fa-pencil"
//                                       title="Edit"
//                                     ></i>
//                                   </button>
//                                 </Link>
//                                 </td>
//                             </tr>
//                           ))
//                         ) : (
//                           <tr>
//                             <td colSpan="5" className="text-center">
//                               No data found
//                             </td>
//                           </tr>
//                         )}
//                       </tbody>
//                     </table>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </Layout>
//   );
// }






























































// import React, {useEffect,useState}from"react";
// import axios from "axios";
// import Layout from "../Layout/Layout";
// import { BACKEND_URL_ADMIN, IMAGE_URL } from "../../config/ApiConfig";
// import { errorHandler, getItem } from "../../utils/helper";
// import { Link } from "react-router-dom";

// export default function Category() {
//   const [Category, setCategory] = useState([]);

//   useEffect(() => {
//     fetchCategory();
//   }, []);

//   // To get all users
//   const fetchCategory = async () => {
//     try {
//       let Token = getItem("token")
//       const res = await axios.post(`${BACKEND_URL_ADMIN}/Category/getcategoryList`, {}, {
//         headers: {
//           Authorization: `Bearer ${Token}`
//         }
//       });
//       setCategory(res?.data?.categoryList||[]);
//     } catch (error) {
//       errorHandler(error);
//     }
//   };

//   // Status change (Active / Inactive)
//   const Categorystatus = async (id, currentStatus) => {
//     const newStatus = currentStatus === "active" ? "inactive" : "active";

//     // Instant UI update
//     setCategory((prev) =>
//       prev.map((cat) =>
//         Category.id === id ? { ...Category, status: newStatus } : Category
//       )
//     );

//     try {
//       const Token = getItem("token");
//       await axios.post(
//         `${BACKEND_URL_ADMIN}/Category/Categorystatus`,
//         { id, status: newStatus },
//         {
//           headers: {
//             Authorization: `Bearer ${Token}`,
//           },
//         }
//       );
//     } catch (error) {
//       errorHandler(error);
//       fetchCategory(); // rollback on error
//     }
//   };

//   return (
//     <Layout>
//       <div className="page-wrapper">
//         {" "}
//         {/* Bread crumb */}
//         <div className="row page-titles">
//           <div className="col-md-5 align-self-center">
//             <h3 className="text-primary">Category Management</h3>
//           </div>
//           <div className="col-md-7 align-self-center">
//             <ol className="breadcrumb">
//               <li className="breadcrumb-item">
//                 <Link to="/">Dashboard</Link>
//               </li>
//               <li className="breadcrumb-item active">Category Management</li>
//             </ol>
//           </div>
//         </div>
//         <div className="container-fluid">
//           <div className="row">
//             <div className="col-12">
//               <div className="card">
//                 <div className="card-body">
//                   <div className="d-flex justify-content-between align-items-center mb-3">
//                     <h4 className="card-title mb-0">Category Listing</h4>
//                     <Link to="/addCategory">
//                       <button className="btn btn-primary">
//                         Add Category
//                       </button>
//                     </Link>
//                   </div>
//                   <div className="table-responsive m-t-40">
//                     <table className="table table-hover table-bordered">
//                       <thead>
//                         <tr>
//                           <th>S.NO</th>
//                           <th>Image</th>
//                           <th>Name</th>
//                           <th>Status</th>
//                           <th>Action</th>
//                         </tr>
//                       </thead>

//                       <tbody>
//                         {Category?.length > 0 ? (
//                           Category.map((Category, index) => (
//                             <tr key={Category.id}>
//                                <td>{index + 1}</td>
//                                <td><img width={"50px"} height={"50px"} src={`${IMAGE_URL}/${Category?.category_image}`} /></td>
//                                <td>{Category?.name}</td>
//                                {/* <td>
//                                 {Category.status === "active" ? "active" : "inactive"}
//                                  </td> */}
//                                  <td>
//                                   <div class="form-check form-switch">
//                                  <input class="form-check-input" type="checkbox" role="switch" id="switchCheckChecked" checked/>
//                                  <label class="form-check-label" for="switchCheckChecked"></label>
//                                  </div>
//                                  </td>
//                                  <td>
//                                 <button className="btn btn-primary">
//                                   <i className="fa fa-pencil" title="Edit"></i>
//                                 </button>
//                                 <button className="btn btn-danger  ms-2">
//                                   <i className="fa fa-trash" title="Delete"></i>
//                                 </button>
//                               </td>
//                             </tr>
//                           ))
//                         ) : (
//                           <tr>
//                             <td colSpan="5" className="text-center">
//                               No data found
//                             </td>
//                           </tr>
//                         )}
//                       </tbody>
//                     </table>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </Layout>
//   );
// } 




