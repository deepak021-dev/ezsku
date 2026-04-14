import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import Layout from "../Layout/Layout";
import { getStoredOrders, saveOrders, generateOrderId } from "./orderStorage";

export default function AddOrder() {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      customerName: "",
      productName: "",
      quantity: "1",
      totalAmount: "",
      status: "active",
      createdAt: new Date().toISOString().split("T")[0],
    },
    validationSchema: Yup.object({
      customerName: Yup.string().required("Customer name is required"),
      productName: Yup.string().required("Product name is required"),
      quantity: Yup.number().min(1).required("Quantity is required"),
      totalAmount: Yup.string().required("Amount is required"),
      status: Yup.string().required("Status is required"),
      createdAt: Yup.string().required("Date is required"),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      try {
        const orders = getStoredOrders();
        const newOrder = {
          _id: `demo-order-${Date.now()}`,
          orderId: generateOrderId(orders),
          customer: { name: values.customerName },
          products: [
            {
              name: values.productName,
              quantity: Number(values.quantity),
            },
          ],
          quantity: Number(values.quantity),
          totalAmount: values.totalAmount,
          status: values.status,
          createdAt: values.createdAt,
        };

        saveOrders([newOrder, ...orders]);
        toast.success("Order added successfully!");
        navigate("/orderList");
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <Layout>
      <div className="page-wrapper">
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-lg-5">
              <div className="card">
                <div className="card-body">
                  <h4 className="card-title">Add Order</h4>
                  <form onSubmit={formik.handleSubmit}>
                    <div className="form-group">
                      <label>Customer Name</label>
                      <input
                        type="text"
                        name="customerName"
                        className={`form-control ${
                          formik.touched.customerName && formik.errors.customerName
                            ? "is-invalid"
                            : ""
                        }`}
                        value={formik.values.customerName}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                      />
                    </div>
                    <div className="form-group">
                      <label>Product Name</label>
                      <input
                        type="text"
                        name="productName"
                        className={`form-control ${
                          formik.touched.productName && formik.errors.productName
                            ? "is-invalid"
                            : ""
                        }`}
                        value={formik.values.productName}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                      />
                    </div>
                    <div className="form-group">
                      <label>Quantity</label>
                      <input
                        type="number"
                        name="quantity"
                        className={`form-control ${
                          formik.touched.quantity && formik.errors.quantity
                            ? "is-invalid"
                            : ""
                        }`}
                        value={formik.values.quantity}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                      />
                    </div>
                    <div className="form-group">
                      <label>Total Amount</label>
                      <input
                        type="text"
                        name="totalAmount"
                        className={`form-control ${
                          formik.touched.totalAmount && formik.errors.totalAmount
                            ? "is-invalid"
                            : ""
                        }`}
                        value={formik.values.totalAmount}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                      />
                    </div>
                    <div className="form-group">
                      <label>Status</label>
                      <select
                        name="status"
                        className="form-control"
                        value={formik.values.status}
                        onChange={formik.handleChange}
                      >
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Date</label>
                      <input
                        type="date"
                        name="createdAt"
                        className="form-control"
                        value={formik.values.createdAt}
                        onChange={formik.handleChange}
                      />
                    </div>
                    <button type="submit" className="btn btn-primary btn-flat m-t-20">
                      Add Order
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
