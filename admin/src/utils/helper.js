import secureLocalStorage from "react-secure-storage";
import { toast } from "react-toastify";

export const setItem = (key, value) => {
  return secureLocalStorage.setItem(key, value);
};
export const getItem = (key) => {
  return secureLocalStorage.getItem(key);
};
export const removeItem = (key) => {
  secureLocalStorage.removeItem(key);
};
export const clearStorage = () => {
  secureLocalStorage.clearStorage();
};

export const errorHandler = (error) => {
  // Ye check karega ki error unauthorized ka to nhi hai, agar hai to user ko login(/) pe redirect kar dega or local storage ko clear kar dega warna normal toast error show kar dega
  if (error?.response?.data?.status !== 401) {
    toast.error(error?.response?.data?.message);
  } else {
    clearStorage();
    window.location.href = "/";
  }
};
































































// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import Layout from "../Layout/Layout";
// import { BACKEND_URL_ADMIN, IMAGE_URL } from "../../config/ApiConfig";
// import { errorHandler, getItem } from "../../utils/helper";
// import { Link } from "react-router-dom";

// export default function AdminProfile() {
//     const [admin, setAdmin] = useState(null);
//     const [loading, setLoading] = useState(true);

//     useEffect(() => {
//         getAdmin();
//     }, []);

//     const getAdmin = async () => {
//         try {
//             const token = getItem("token");


//             const res = await axios.post(`${BACKEND_URL_ADMIN}/adminprofile`, {},
//                 {
//                     headers: {
//                         Authorization: `Bearer ${token}`
//                     },
//                 }
//             );

//             setAdmin(res?.data?.AdminData);

//         } catch (err) {
//             errorHandler(err);
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <Layout>
//             <div className="page-wrapper">
//                 {/* Header */}
//                 <div className="row page-titles mb-4">
//                     <div className="col-md-6">
//                         <h3 className="fw-bold">Admin Profile</h3>
//                     </div>
//                     <div className="col-md-6 text-end">
//                         <ol className="breadcrumb justify-content-end">
//                             <li className="breadcrumb-item">
//                                 <Link to="/dashboard">Dashboard</Link>
//                             </li>
//                             <li className="breadcrumb-item active">Profile</li>
//                         </ol>
//                     </div>
//                 </div>

//                 <div className="container-fluid">
//                     {loading && (
//                         <div className="text-center text-muted mt-5">
//                             Loading admin profile...
//                         </div>
//                     )}

//                     {!loading && admin && (
//                         <div className="row justify-content-center">
//                             <div className="col-lg-8">
//                                 <div className="card shadow-sm border-0">
//                                     <div className="card-body">
//                                         {/* Top */}
//                                         <div className="d-flex align-items-center mb-4">
//                                             <div className="admin-avatar">
//                                                 <img height={'80px'} width={'100px'} src={`${IMAGE_URL}/${admin?.profile_image}`} />
//                                                 <i className="fa fa-user-shield"></i>
//                                             </div>
//                                             <div className="ms-3">
//                                                 <h5 className="mb-1">{admin?.name}</h5>
//                                                 <span className="badge bg-primary">
//                                                     {admin.role_id === '1' ? "Super Admin" : "Admin"}
//                                                 </span>
//                                             </div>
//                                         </div>

//                                         <hr />

//                                         {/* Info */}
//                                         <div className="row">
//                                             <InfoItem label="Email" value={admin?.email} />
//                                             <InfoItem label="Account Status" value="Active" />
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     )}

//                     {!loading && !admin && (
//                         <div className="text-center text-muted">
//                             Admin profile not found
//                         </div>
//                     )}
//                 </div>
//             </div>

//             {/* Styles */}
//             <style>{`
//         .admin-avatar {
//           width: 70px;
//           height: 70px;
//           background: #f1f3f5;
//           border-radius: 50%;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           font-size: 30px;
//           color: #495057;
//         }

//         .info-item {
//           margin-bottom: 18px;
//         }

//         .info-item span {
//           display: block;
//           font-size: 13px;
//           color: #6c757d;
//         }

//         .info-item strong {
//           font-size: 15px;
//           color: #212529;
//         }
//       `}</style>
//         </Layout>
//     );
// }

// const InfoItem = ({ label, value }) => (
//     <div className="col-md-6 info-item">
//         <span>{label}</span>
//         <strong>{value}</strong>
//     </div>
// );