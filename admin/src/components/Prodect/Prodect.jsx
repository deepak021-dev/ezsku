import React, { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../Layout/Layout";
import { BACKEND_URL_ADMIN } from "../../config/ApiConfig";
import { errorHandler, getItem ,setItem} from "../../utils/helper";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

export default function Product() {
  const [product, setProduct] = useState([]);

  useEffect(() => {
    fetchProduct();
  }, []);

  // To get all users
  const fetchProduct = async () => {
    try {
      let Token = getItem("token")

      const res = await axios.post(`${BACKEND_URL_ADMIN}/product/prodectList`, {}, {

        headers: {
          Authorization: `Bearer ${Token}`
        }
      });

      setProduct(res?.data?.productList);


    } catch (error) {
      errorHandler(error);
    }
  };


  const Prodectstatus = async (proId, currentstatus) => {
    try {
      let Token = getItem("token")
      const newStatus = currentstatus === "active" ? "inactive" : "active";
      const res = await axios.post(`${BACKEND_URL_ADMIN}/product/prodectstatus`,
        {
          id: proId,
          status: newStatus
        }, {
        headers: {
          Authorization: `Bearer ${Token}`
        }
      });
      toast.success(res?.data?.categoryList || "Status Change Successfully!");

      fetchProduct(res?.data?.prodectList);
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
            <h3 className="text-primary">Product Management</h3>
          </div>
          <div className="col-md-7 align-self-center">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link to="/">Dashboard</Link>
              </li>
              <li className="breadcrumb-item active">Product Management</li>
            </ol>
          </div>
        </div>
        <div className="container-fluid">
          <div className="row">
            <div className="col-12">
              <div className="card">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h4 className="card-title mb-0">Product Listing</h4>
                    <Link to="/addprodect">
                      <button className="btn btn-primary">
                        Add product
                      </button>
                    </Link>
                  </div>
                  <div className="table-responsive m-t-40">
                    <table className="table table-hover table-bordered">
                      <thead>
                        <tr>
                          <th>S.NO</th>
                          <th>Name</th>
                          <th>Category Name</th>
                          <th>description</th>
                          <th>price</th>
                          <th>Status</th>
                          <th>Action</th>
                        </tr>
                      </thead>

                      <tbody>
                        {product?.length > 0 ? (
                          product.map((product, index) => (

                            < tr key={product._id} >
                              <td>{index + 1}</td>
                              <td>{product.name}</td>
                              <td>{product.category.name}</td>
                              <td>{product.description}</td>
                              <td>{product.price}</td>
                              <td>
                                <div className="form-check form-switch">
                                  <input className="form-check-input" type="checkbox" role="switch" id="switchCheckChecked"
                                    checked={product.status === "active"} onChange={() => { Prodectstatus(product._id, product.status) }}
                                  />
                                  <label className="form-check-label" htmlFor="switchCheckChecked"></label>
                                  {product.status === "active" ? "Active" : "Inactive"}
                                </div>
                              </td>
                              <td>
                                <Link to={`/editprodect`}>
                                  <button className="btn btn-primary"
                                    onClick={() => { setItem("product_id", product._id) }}
                                  >                                     <i
                                    className="fa fa-pencil"
                                    title="Edit"
                                  ></i>
                                  </button>
                                </Link>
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
    </Layout >
  );
}
