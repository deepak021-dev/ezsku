export const BACKEND_URL_ADMIN = "http://localhost:3001/Admin"; // Change this according to your backend
export const IMAGE_URL = "http://localhost:3001";



































// import React from "react";
// import { Link } from "react-router-dom";
// import axios from "axios"
// import { BACKEND_URL_ADMIN } from "../config/ApiConfig"
// import Layout from "./Layout/Layout";
// import { useState, useEffect } from "react";
// import { getItem, errorHandler } from "../utils/helper";

// export default function Dashboard() {
//   const [state, setState] = useState([]);

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   // To gett all category
//   const fetchUsers = async () => {
//     const Token = getItem("token")

//     try {
//       const res = await axios.post(${BACKEND_URL_ADMIN}/count/getDashboardCount, {}, { headers: { "Authorization": Bearer ${Token} } });
//       console.log(res?.data);
//       setState(res?.data);
//     } catch (error) {
//       errorHandler(error);
//     }
//   };
//   return (
//     <>
//       <Layout>
//         <div className="page-wrapper">
//           {/* Bread crumb */}
//           <div className="row page-titles">
//             <div className="col-md-5 align-self-center">
//               <h3 className="text-primary">Dashboard</h3>
//             </div>
//             <div className="col-md-7 align-self-center">
//               <ol className="breadcrumb">
//                 {/* <li className="breadcrumb-item">
//                     <Link to="/">Dashboard</Link>
//                   </li> */}
//                 <li className="breadcrumb-item active"> Dashboard</li>
//               </ol>
//             </div>
//           </div>
//           {/* End Bread crumb */}
//           {/* Container fluid  */}
//           <div className="container-fluid">
//             <div className="row">
//               <div className="col-lg-4">
//                 <div className="card">
//                   <div className="card-body">
//                     <div className="stat-widget-seven">
//                       <div className="row">
//                         <div className="col-2">
//                           <i className="cc XRP" title="XRP" />
//                         </div>
//                         <div className="col-5">
//                           <h3>Total Users</h3>
//                         </div>
//                         <div className="col-5 text-right">
//                           <h3> {state.totalUser}</h3>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//               <div className="col-lg-4">
//                 <div className="card">
//                   <div className="card-body">
//                     <div className="stat-widget-seven">
//                       <div className="row">
//                         <div className="col-2">
//                           <i className="cc XRP" title="XRP" />
//                         </div>
//                         <div className="col-5">
//                           <h3>Total Products</h3>
//                         </div>
//                         <div className="col-5 text-right">
//                           <h3>{state.totalPorduct}</h3>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//               <div className="col-lg-4">
//                 <div className="card">
//                   <div className="card-body">
//                     <div className="stat-widget-seven">
//                       <div className="row">
//                         <div className="col-2">
//                           <i className="cc XRP" title="XRP" />
//                         </div>
//                         <div className="col-5">
//                           <h3>Total Categories</h3>
//                         </div>
//                         <div className="col-5 text-right">
//                           <h3>{state.totalCategory}</h3>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//               <div className="col-lg-4">
//                 <div className="card">
//                   <div className="card-body">
//                     <div className="stat-widget-seven">
//                       <div className="row">
//                         <div className="col-2">
//                           <i className="cc XRP" title="XRP" />
//                         </div>
//                         <div className="col-5">
//                           <h3>Total Orders</h3>
//                         </div>
//                         <div className="col-5 text-right">
//                           <h3>50</h3>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//               <div className="col-lg-4">
//                 <div className="card">
//                   <div className="card-body">
//                     <div className="stat-widget-seven">
//                       <div className="row">
//                         <div className="col-2">
//                           <i className="cc XRP" title="XRP" />
//                         </div>
//                         <div className="col-5">
//                           <h3>Order Delivered</h3>
//                         </div>
//                         <div className="col-5 text-right">
//                           <h3>50</h3>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//               <div className="col-lg-4">
//                 <div className="card">
//                   <div className="card-body">
//                     <div className="stat-widget-seven">
//                       <div className="row">
//                         <div className="col-2">
//                           <i className="cc XRP" title="XRP" />
//                         </div>
//                         <div className="col-5">
//                           <h3>Total Revenue</h3>
//                         </div>
//                         <div className="col-5 text-right">
//                           <h3>$5000</h3>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//             {/* /# row */}
//             <div className="row">
//               <div className="col-lg-12">
//                 <div className="card">
//                   <div className="card-title">
//                     <h4>Latest Users</h4>
//                   </div>
//                   <div className="card-body">
//                     <div className="table-responsive">
//                       <table className="table table-de mb-0">
//                         <thead>
//                           <tr>
//                             <th>Date</th>
//                             <th>Type</th>
//                             <th>Amount BTC</th>
//                             <th>BTC Remaining</th>
//                             <th>Price</th>
//                             <th>USD</th>
//                             <th>Fee (%)</th>
//                             <th>Cancel</th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           <tr>
//                             <td>2018-01-31 06:51:51</td>
//                             <td className="success">Buy</td>
//                             <td>
//                               <i className="cc BTC" /> 0.58647
//                             </td>
//                             <td>
//                               <i className="cc BTC" /> 0.58647
//                             </td>
//                             <td>11900.12</td>
//                             <td>$ 6979.78</td>
//                             <td>0.2</td>
//                             <td>
//                               <button className="btn btn-sm round btn-outline-danger">
//                                 Cancel
//                               </button>
//                             </td>
//                           </tr>
//                           <tr>
//                             <td>2018-01-31 06:50:50</td>
//                             <td className="danger">Sell</td>
//                             <td>
//                               <i className="cc BTC" /> 1.38647
//                             </td>
//                             <td>
//                               <i className="cc BTC" /> 0.38647
//                             </td>
//                             <td>11905.09</td>
//                             <td>$ 4600.97</td>
//                             <td>0.2</td>
//                             <td>
//                               <button className="btn btn-sm round btn-outline-danger">
//                                 Cancel
//                               </button>
//                             </td>
//                           </tr>
//                           <tr>
//                             <td>2018-01-31 06:49:51</td>
//                             <td className="success">Buy</td>
//                             <td>
//                               <i className="cc BTC" /> 0.45879
//                             </td>
//                             <td>
//                               <i className="cc BTC" /> 0.45879
//                             </td>
//                             <td>11901.85</td>
//                             <td>$ 5460.44</td>
//                             <td>0.2</td>
//                             <td>
//                               <button className="btn btn-sm round btn-outline-danger">
//                                 Cancel
//                               </button>
//                             </td>
//                           </tr>
//                           <tr>
//                             <td>2018-01-31 06:51:51</td>
//                             <td className="success">Buy</td>
//                             <td>
//                               <i className="cc BTC" /> 0.89877
//                             </td>
//                             <td>
//                               <i className="cc BTC" /> 0.89877
//                             </td>
//                             <td>11899.25</td>
//                             <td>$ 10694.6</td>
//                             <td>0.2</td>
//                             <td>
//                               <button className="btn btn-sm round btn-outline-danger">
//                                 Cancel
//                               </button>
//                             </td>
//                           </tr>
//                           <tr>
//                             <td>2018-01-31 06:51:51</td>
//                             <td className="danger">Sell</td>
//                             <td>
//                               <i className="cc BTC" /> 0.45712
//                             </td>
//                             <td>
//                               <i className="cc BTC" /> 0.45712
//                             </td>
//                             <td>11908.58</td>
//                             <td>$ 5443.65</td>
//                             <td>0.2</td>
//                             <td>
//                               <button className="btn btn-sm round btn-outline-danger">
//                                 Cancel
//                               </button>
//                             </td>
//                           </tr>
//                           <tr>
//                             <td>2018-01-31 06:51:51</td>
//                             <td className="success">Buy</td>
//                             <td>
//                               <i className="cc BTC" /> 0.58647
//                             </td>
//                             <td>
//                               <i className="cc BTC" /> 0.58647
//                             </td>
//                             <td>11900.12</td>
//                             <td>$ 6979.78</td>
//                             <td>0.2</td>
//                             <td>
//                               <button className="btn btn-sm round btn-outline-danger">
//                                 Cancel
//                               </button>
//                             </td>
//                           </tr>
//                         </tbody>
//                       </table>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* /# row */}
//             <div className="row">
//               <div className="col-lg-12">
//                 <div className="card">
//                   <div className="card-title">
//                     <h4>Active Order</h4>
//                   </div>
//                   <div className="card-body">
//                     <div className="table-responsive">
//                       <table className="table table-de mb-0">
//                         <thead>
//                           <tr>
//                             <th>Date</th>
//                             <th>Type</th>
//                             <th>Amount BTC</th>
//                             <th>BTC Remaining</th>
//                             <th>Price</th>
//                             <th>USD</th>
//                             <th>Fee (%)</th>
//                             <th>Cancel</th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           <tr>
//                             <td>2018-01-31 06:51:51</td>
//                             <td className="success">Buy</td>
//                             <td>
//                               <i className="cc BTC" /> 0.58647
//                             </td>
//                             <td>
//                               <i className="cc BTC" /> 0.58647
//                             </td>
//                             <td>11900.12</td>
//                             <td>$ 6979.78</td>
//                             <td>0.2</td>
//                             <td>
//                               <button className="btn btn-sm round btn-outline-danger">
//                                 Cancel
//                               </button>
//                             </td>
//                           </tr>
//                           <tr>
//                             <td>2018-01-31 06:50:50</td>
//                             <td className="danger">Sell</td>
//                             <td>
//                               <i className="cc BTC" /> 1.38647
//                             </td>
//                             <td>
//                               <i className="cc BTC" /> 0.38647
//                             </td>
//                             <td>11905.09</td>
//                             <td>$ 4600.97</td>
//                             <td>0.2</td>
//                             <td>
//                               <button className="btn btn-sm round btn-outline-danger">
//                                 Cancel
//                               </button>
//                             </td>
//                           </tr>
//                           <tr>
//                             <td>2018-01-31 06:49:51</td>
//                             <td className="success">Buy</td>
//                             <td>
//                               <i className="cc BTC" /> 0.45879
//                             </td>
//                             <td>
//                               <i className="cc BTC" /> 0.45879
//                             </td>
//                             <td>11901.85</td>
//                             <td>$ 5460.44</td>
//                             <td>0.2</td>
//                             <td>
//                               <button className="btn btn-sm round btn-outline-danger">
//                                 Cancel
//                               </button>
//                             </td>
//                           </tr>
//                           <tr>
//                             <td>2018-01-31 06:51:51</td>
//                             <td className="success">Buy</td>
//                             <td>
//                               <i className="cc BTC" /> 0.89877
//                             </td>
//                             <td>
//                               <i className="cc BTC" /> 0.89877
//                             </td>
//                             <td>11899.25</td>
//                             <td>$ 10694.6</td>
//                             <td>0.2</td>
//                             <td>
//                               <button className="btn btn-sm round btn-outline-danger">
//                                 Cancel
//                               </button>
//                             </td>
//                           </tr>
//                           <tr>
//                             <td>2018-01-31 06:51:51</td>
//                             <td className="danger">Sell</td>
//                             <td>
//                               <i className="cc BTC" /> 0.45712
//                             </td>
//                             <td>
//                               <i className="cc BTC" /> 0.45712
//                             </td>
//                             <td>11908.58</td>
//                             <td>$ 5443.65</td>
//                             <td>0.2</td>
//                             <td>
//                               <button className="btn btn-sm round btn-outline-danger">
//                                 Cancel
//                               </button>
//                             </td>
//                           </tr>
//                           <tr>
//                             <td>2018-01-31 06:51:51</td>
//                             <td className="success">Buy</td>
//                             <td>
//                               <i className="cc BTC" /> 0.58647
//                             </td>
//                             <td>
//                               <i className="cc BTC" /> 0.58647
//                             </td>
//                             <td>11900.12</td>
//                             <td>$ 6979.78</td>
//                             <td>0.2</td>
//                             <td>
//                               <button className="btn btn-sm round btn-outline-danger">
//                                 Cancel
//                               </button>
//                             </td>
//                           </tr>
//                         </tbody>
//                       </table>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* End PAge Content */}
//           </div>
//           {/* End Container fluid  */}
//           {/* footer */}
//           <footer className="footer">
//             © 2018 CoinDash All Right Reserved.
//           </footer>
//           {/* End footer */}
//         </div>
//       </Layout>
//     </>
//   );
// }

// // }