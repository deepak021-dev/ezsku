import React, { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../Layout/Layout";
import { BACKEND_URL_ADMIN, IMAGE_URL } from "../../config/ApiConfig";
import { errorHandler, getItem, setItem } from "../../utils/helper";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

export default function Category() {
  const [Category, setCategory] = useState([]);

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

  // const handleEdit = edit

   const Categorystatus = async (catId , currentstatus) => {
    try {
      let Token = getItem("token")
      const newStatus = currentstatus === "active" ? "inactive" : "active";
      const res = await axios.post(`${BACKEND_URL_ADMIN}/Category/Categorystatus`, 
        {
        id: catId,
        status: newStatus
        }, {
        headers: {
          Authorization: `Bearer ${Token}`
        }
      });
        toast.success(res?.data?.categoryList || "Status Change Successfully!");

      fetchCategory(res?.data?.categoryList);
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
            <h3 className="text-primary">Category Management</h3>
          </div>
          <div className="col-md-7 align-self-center">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link to="/">Dashboard</Link>
              </li>
              <li className="breadcrumb-item active">Category Management</li>
            </ol>
          </div>
        </div>
        <div className="container-fluid">
          <div className="row">
            <div className="col-12">
              <div className="card">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h4 className="card-title mb-0">Category Listing</h4>
                    <Link to="/addCategory">
                      <button className="btn btn-primary">
                        Add Category
                      </button>
                    </Link>
                  </div>
                  <div className="table-responsive m-t-40">
                    <table className="table table-hover table-bordered">
                      <thead>
                        <tr>
                          <th>S.NO</th>
                          <th>Image</th>
                          <th>Name</th>
                          <th>Status</th>
                          <th>Action</th>
                        </tr>
                      </thead>

                      <tbody>
                        {Category?.length > 0 ? (
                          Category.map((Category, index) => (
                            <tr key={Category.id}>
                              <td>{index + 1}</td>
                              <td><img width={"50px"} height={"50px"} src={`${IMAGE_URL}/${Category?.category_image}`} /></td>
                              <td>{Category?.name}</td>
                              {/* <td>
                                {Category.status === "active" ? "active" : "inactive"}
                                 </td> */}
                              <td>
                                 <div className="form-check form-switch">
                                  <input className="form-check-input" type="checkbox" role="switch" id="switchCheckChecked" 
                                  checked={Category.status==="active"} onChange={()=> {Categorystatus(Category._id, Category.status)}} />
                                  <label className="form-check-label" htmlFor="switchCheckChecked"></label>
                                  {Category.status === "active" ? "Active" : "Inactive"}
                                </div>

                              </td>
                              <td>
                                 <Link to={`/editCategory`}>
                                   <button className="btn btn-primary"
                                   onClick={()=>{setItem("category_id",Category._id)}}
                                   >                                     <i
                                      className="fa fa-pencil"
                                      title="Edit"
                                    ></i>
                                  </button>
                                </Link>
                              </td>
                              
                            </tr>
                          ))
                        ) :
                          (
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




