import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../Layout/Layout";
import { setItem } from "../../utils/helper";
import { getStoredOrders, saveOrders } from "./orderStorage";

const getOrderId = (order) =>
  order?.orderId || order?.order_id || order?._id || order?.id || "--";

const getCustomerName = (order) =>
  order?.user?.name ||
  order?.customer?.name ||
  order?.shippingAddress?.name ||
  order?.name ||
  "--";

const getProducts = (order) => {
  if (Array.isArray(order?.products) && order.products.length > 0) {
    return order.products
      .map((item) => item?.product?.name || item?.name || item?.title)
      .filter(Boolean)
      .join(", ");
  }

  if (order?.product?.name) {
    return order.product.name;
  }

  return order?.productName || order?.title || "--";
};

const getQuantity = (order) => {
  if (typeof order?.quantity === "number" || typeof order?.quantity === "string") {
    return order.quantity;
  }

  if (Array.isArray(order?.products) && order.products.length > 0) {
    return order.products.reduce(
      (total, item) => total + Number(item?.quantity || 0),
      0
    );
  }

  return "--";
};

const getAmount = (order) =>
  order?.totalAmount ||
  order?.grandTotal ||
  order?.amount ||
  order?.total ||
  order?.price ||
  "--";

const getStatus = (order) =>
  order?.status ||
  order?.orderStatus ||
  order?.deliveryStatus ||
  order?.payment_status ||
  "Pending";

const getDate = (order) => {
  const rawDate = order?.createdAt || order?.orderDate || order?.date;

  if (!rawDate) {
    return "--";
  }

  const parsedDate = new Date(rawDate);

  if (Number.isNaN(parsedDate.getTime())) {
    return rawDate;
  }

  return parsedDate.toLocaleDateString();
};

export default function Order() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    setOrders(getStoredOrders());
  }, []);

  const handleStatusChange = (orderId, currentStatus) => {
    const updatedOrders = orders.map((order) =>
      order._id === orderId
        ? {
            ...order,
            status: currentStatus === "active" ? "inactive" : "active",
          }
        : order
    );

    setOrders(updatedOrders);
    saveOrders(updatedOrders);
  };

  return (
    <Layout>
      <div className="page-wrapper">
        <div className="row page-titles">
          <div className="col-md-5 align-self-center">
            <h3 className="text-primary">Order Management</h3>
          </div>
          <div className="col-md-7 align-self-center">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link to="/dashboard">Dashboard</Link>
              </li>
              <li className="breadcrumb-item active">Order Management</li>
            </ol>
          </div>
        </div>

        <div className="container-fluid">
          <div className="row">
            <div className="col-12">
                <div className="card">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h4 className="card-title mb-0">Order Listing</h4>
                    <Link to="/addOrder">
                      <button className="btn btn-primary">Add Order</button>
                    </Link>
                  </div>

                  <div className="table-responsive m-t-40">
                    <table className="table table-hover table-bordered">
                      <thead>
                        <tr>
                          <th>S.NO</th>
                          <th>Order ID</th>
                          <th>Customer</th>
                          <th>Products</th>
                          <th>Quantity</th>
                          <th>Amount</th>
                          <th>Status</th>
                          <th>Date</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.length > 0 ? (
                          orders.map((order, index) => (
                            <tr key={order?._id || order?.id || `${getOrderId(order)}-${index}`}>
                              <td>{index + 1}</td>
                              <td>{getOrderId(order)}</td>
                              <td>{getCustomerName(order)}</td>
                              <td>{getProducts(order)}</td>
                              <td>{getQuantity(order)}</td>
                              <td>{getAmount(order)}</td>
                              <td>
                                <div className="form-check form-switch">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    role="switch"
                                    checked={getStatus(order) === "active"}
                                    onChange={() =>
                                      handleStatusChange(order._id, getStatus(order))
                                    }
                                  />
                                  <label className="form-check-label">
                                    {getStatus(order) === "active"
                                      ? "Active"
                                      : "Inactive"}
                                  </label>
                                </div>
                              </td>
                              <td>{getDate(order)}</td>
                              <td>
                                <Link to="/editOrder">
                                  <button
                                    className="btn btn-primary"
                                    onClick={() => setItem("order_id", order._id)}
                                  >
                                    <i className="fa fa-pencil" title="Edit"></i>
                                  </button>
                                </Link>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan="9" className="text-center">
                              No orders found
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
