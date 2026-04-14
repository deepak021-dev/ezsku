import React, { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../Layout/Layout";
import { BACKEND_URL_ADMIN } from "../../config/ApiConfig";
import { errorHandler, getItem } from "../../utils/helper";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

export default function User() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchUsers();
  }, []);

  // To gett all users
  const fetchUsers = async () => {
    try {
      const res = await axios.post(`${BACKEND_URL_ADMIN}/user/getUser`);
      setUsers(res?.data?.userList);
    } catch (error) {
      errorHandler(error);
    }
  };



  const userstatus = async (useId, currentstatus) => {
    try {
      let Token = getItem("token")
      const newStatus = currentstatus === "active" ? "inactive" : "active";
      const res = await axios.post(`${BACKEND_URL_ADMIN}/user/Userstatus`,
        {
          _id: useId,
          status: newStatus
        }, {
        headers: {
          Authorization: `Bearer ${Token}`
        }
      });
        toast.success(res?.data?.categoryList || "Status Change Successfully!");
      fetchUsers(res?.data?.userList);
    } catch (error) {
      errorHandler(error);
    }
  };

  return (
    <Layout>
      <div className="page-wrapper">
        {" "}
        {/* Bread crumb */}
        <div className="row page-titles">
          <div className="col-md-5 align-self-center">
            <h3 className="text-primary">User Management</h3>
          </div>
          <div className="col-md-7 align-self-center">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link to="/">Dashboard</Link>
              </li>
              <li className="breadcrumb-item active">User Management</li>
            </ol>
          </div>
        </div>
        <div className="container-fluid">
          <div className="row">
            <div className="col-12">
              <div className="card">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h4 className="card-title mb-0">Users Listing</h4>
                    <Link to="/Category">
                      <button className="btn btn-primary">
                        Add User
                      </button>
                    </Link>
                  </div>
                  <div className="table-responsive m-t-40">
                    <table className="table table-hover table-bordered">
                      <thead>
                        <tr>
                          <th>S.NO</th>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Phone NO.</th>
                          <th>Country</th>
                          <th>Countrycode</th>
                          <th>Status</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {users?.length > 0 ? (
                          users.map((user, index) => (
                            <tr key={user.id}>
                              <td>{index + 1}</td>
                              <td>{user?.name}</td>
                              <td>{user?.email}</td>
                              <td>{user?.mobile}</td>
                              <td>{user?.country}</td>
                              <td>{user?.countrycode}</td>
                              <td>
                                <div className="form-check form-switch">
                                  <input className="form-check-input" type="checkbox" role="switch" id="switchCheckChecked"
                                    checked={user.status === "active"} onChange={() => { userstatus(user._id, user.status) }}
                                  />
                                  <label className="form-check-label" htmlFor="switchCheckChecked"></label>
                                  {user.status === "active" ? "Active" : "Inactive"}
                                </div>
                              </td>
                              <td>
                                <button className="btn btn-primary">
                                  <i className="fa fa-pencil" title="Edit"></i>
                                </button>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan="5" className="text-center">
                              No data found
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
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






























































































































































































































































































// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import Layout from "../Layout/Layout";
// import { BACKEND_URL_ADMIN, IMAGE_URL } from "../../config/ApiConfig";
// import { errorHandler, getItem, setItem } from "../../utils/helper";
// import { Link } from "react-router-dom";

// export default function User() {
//   const [users, setUsers] = useState([]);

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   // To gett all users
//   const fetchUsers = async () => {
//     let Token = getItem("token")

//     try {

//       const res = await axios.post(`${BACKEND_URL_ADMIN}/user/getUser`,
//          {}, { headers: { "Authorization": `Bearer ${Token}` } });
//       setUsers(res?.data?.userList);

//     } catch (error) {
//       errorHandler(error);
//     }
//   };

//   return (
//     <Layout>
//       <div className="page-wrapper">
//         {" "}
//         {/* Bread crumb */}
//         <div className="row page-titles">
//           <div className="col-md-5 align-self-center">
//             <h3 className="text-primary">User Management</h3>
//           </div>
//           <div className="col-md-7 align-self-center">
//             <ol className="breadcrumb">
//               <li className="breadcrumb-item">
//                 <Link to="/dashboard">Dashboard</Link>
//               </li>
//               <li className="breadcrumb-item active">User Management</li>
//             </ol>
//           </div>
//         </div>
//         <div className="container-fluid">
//           <div className="row">
//             <div className="col-12">
//               <div className="card">
//                 <div className="card-body">
//                   <h4 className="card-title">User Listing</h4>

//                   <div className="table-responsive m-t-40">
//                     <table className="table table-hover table-bordered">
//                       <thead>
//                         <tr>
//                           <th>SR.NO</th>
//                           <th>User_image</th>
//                           <th>Name</th>
//                           <th>Email</th>
//                           <th>Mobile</th>
//                           <th>Status</th>
//                           <th>Action</th>
//                         </tr>
//                       </thead>

//                       <tbody>
//                         {users?.length > 0 ? (
//                           users.map((user, index) => (
//                             <tr key={user.id}>
//                               <td>{index + 1}</td>
//                               <td>{<img height={'50px'} width={'50px'} src={`${IMAGE_URL}/${user?.profile_image}`}></img>}</td>
//                               <td>{user?.name}</td>
//                               <td>{user?.email}</td>
//                               <td>{user?.mobile}</td>
//                               <td>{user?.status === "active" ? "active" : "inactive"}</td>
                              

//                               <td>{new Date(user?.createdAt).toLocaleString()}</td>
//                               <td>

//                                 <Link to={"updateProfile"}>
//                                   <button
//                                     className="btn btn-primary"
//                                     onClick={() => setItem("admin_id", user._id)}
//                                   >
//                                     <i className="fa fa-pencil" title="Edit"></i>
//                                   </button>
//                                 </Link>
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

























































































































































































