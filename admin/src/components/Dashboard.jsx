import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Layout from "./Layout/Layout";
import { BACKEND_URL_ADMIN } from "../config/ApiConfig";
import { errorHandler, getItem } from "../utils/helper";
import { getStoredOrders } from "./Order/orderStorage";

const getOrderList = (state) =>
  state?.latestOrders ||
  state?.recentOrders ||
  state?.orderList ||
  state?.orders ||
  getStoredOrders();

const getOrderStatus = (order) =>
  order?.status ||
  order?.orderStatus ||
  order?.deliveryStatus ||
  order?.payment_status ||
  "Pending";

const getOrderId = (order) =>
  order?.orderId || order?.order_id || order?._id || order?.id || "--";

const getCustomerName = (order) =>
  order?.user?.name ||
  order?.customer?.name ||
  order?.shippingAddress?.name ||
  order?.name ||
  "--";

const getProductLabel = (order) => {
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

const getOrderAmount = (order) =>
  order?.totalAmount ||
  order?.grandTotal ||
  order?.amount ||
  order?.total ||
  order?.price ||
  "--";

const getOrderDate = (order) => {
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

const renderOrderRows = (orders) => {
  if (!orders.length) {
    return (
      <tr>
        <td colSpan="6" className="text-center">
          No orders found
        </td>
      </tr>
    );
  }

  return orders.map((order, index) => (
    <tr key={order?._id || order?.id || `${getOrderId(order)}-${index}`}>
      <td>{index + 1}</td>
      <td>{getOrderId(order)}</td>
      <td>{getCustomerName(order)}</td>
      <td>{getProductLabel(order)}</td>
      <td>{getOrderAmount(order)}</td>
      <td>{getOrderStatus(order)}</td>
    </tr>
  ));
};

export default function Dashboard() {
  const [state, setState] = useState({});

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const token = getItem("token");
      const res = await axios.post(
        `${BACKEND_URL_ADMIN}/dashboard/getDashboardCount`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setState(res?.data || {});
    } catch (error) {
      errorHandler(error);
      setState({});
    }
  };

  const latestOrders = getOrderList(state);
  const activeOrders =
    state?.activeOrders ||
    state?.activeOrderList ||
    latestOrders.filter((order) =>
      ["pending", "processing", "confirmed"].includes(
        String(getOrderStatus(order)).toLowerCase()
      )
    );

  const totalOrders =
    state?.totalOrder || state?.totalOrders || state?.orderCount || latestOrders.length;
  const deliveredOrders =
    state?.deliveredOrder ||
    state?.orderDelivered ||
    state?.deliveredOrders ||
    latestOrders.filter(
      (order) => String(getOrderStatus(order)).toLowerCase() === "delivered"
    ).length;
  const totalRevenue =
    state?.totalRevenue || state?.revenue || state?.totalAmount || 0;

  return (
    <Layout>
      <div className="page-wrapper">
        <div className="row page-titles">
          <div className="col-md-5 align-self-center">
            <h3 className="text-primary">Dashboard</h3>
          </div>
          <div className="col-md-7 align-self-center">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link to="/">Dashboard</Link>
              </li>
              <li className="breadcrumb-item active">Dashboard</li>
            </ol>
          </div>
        </div>

        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-4">
              <div className="card">
                <div className="card-body">
                  <div className="stat-widget-seven">
                    <div className="row">
                      <div className="col-2">
                        <i className="cc XRP" title="XRP" />
                      </div>
                      <div className="col-5">
                        <h3>Total Users</h3>
                      </div>
                      <div className="col-5 text-right">
                        <h3>{state?.totalUser || 0}</h3>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="card">
                <div className="card-body">
                  <div className="stat-widget-seven">
                    <div className="row">
                      <div className="col-2">
                        <i className="cc XRP" title="XRP" />
                      </div>
                      <div className="col-5">
                        <h3>Total Products</h3>
                      </div>
                      <div className="col-5 text-right">
                        <h3>{state?.totalProduct || 0}</h3>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="card">
                <div className="card-body">
                  <div className="stat-widget-seven">
                    <div className="row">
                      <div className="col-2">
                        <i className="cc XRP" title="XRP" />
                      </div>
                      <div className="col-5">
                        <h3>Total Categories</h3>
                      </div>
                      <div className="col-5 text-right">
                        <h3>{state?.totalCategory || 0}</h3>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <Link to="/orderList" className="text-decoration-none">
                <div className="card">
                  <div className="card-body">
                    <div className="stat-widget-seven">
                      <div className="row">
                        <div className="col-2">
                          <i className="cc XRP" title="XRP" />
                        </div>
                        <div className="col-5">
                          <h3>Total Orders</h3>
                        </div>
                        <div className="col-5 text-right">
                          <h3>{totalOrders}</h3>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </div>

            <div className="col-lg-4">
              <div className="card">
                <div className="card-body">
                  <div className="stat-widget-seven">
                    <div className="row">
                      <div className="col-2">
                        <i className="cc XRP" title="XRP" />
                      </div>
                      <div className="col-5">
                        <h3>Order Delivered</h3>
                      </div>
                      <div className="col-5 text-right">
                        <h3>{deliveredOrders}</h3>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="card">
                <div className="card-body">
                  <div className="stat-widget-seven">
                    <div className="row">
                      <div className="col-2">
                        <i className="cc XRP" title="XRP" />
                      </div>
                      <div className="col-5">
                        <h3>Total Revenue</h3>
                      </div>
                      <div className="col-5 text-right">
                        <h3>{totalRevenue}</h3>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-12">
              <div className="card">
                <div className="card-title d-flex justify-content-between align-items-center px-3 pt-3">
                  <h4 className="mb-0">Latest Orders</h4>
                  <Link to="/orderList">View all</Link>
                </div>
                <div className="card-body">
                  <div className="table-responsive">
                    <table className="table table-de mb-0">
                      <thead>
                        <tr>
                          <th>S.NO</th>
                          <th>Order ID</th>
                          <th>Customer</th>
                          <th>Product</th>
                          <th>Amount</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>{renderOrderRows(latestOrders)}</tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-12">
              <div className="card">
                <div className="card-title px-3 pt-3">
                  <h4 className="mb-0">Active Order</h4>
                </div>
                <div className="card-body">
                  <div className="table-responsive">
                    <table className="table table-de mb-0">
                      <thead>
                        <tr>
                          <th>S.NO</th>
                          <th>Order ID</th>
                          <th>Customer</th>
                          <th>Product</th>
                          <th>Amount</th>
                          <th>Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {activeOrders.length ? (
                          activeOrders.map((order, index) => (
                            <tr
                              key={
                                order?._id ||
                                order?.id ||
                                `${getOrderId(order)}-active-${index}`
                              }
                            >
                              <td>{index + 1}</td>
                              <td>{getOrderId(order)}</td>
                              <td>{getCustomerName(order)}</td>
                              <td>{getProductLabel(order)}</td>
                              <td>{getOrderAmount(order)}</td>
                              <td>{getOrderDate(order)}</td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan="6" className="text-center">
                              No active orders found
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

        <footer className="footer">(c) 2018 CoinDash All Right Reserved.</footer>
      </div>
    </Layout>
  );
}
