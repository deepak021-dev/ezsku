import { getItem, setItem } from "../../utils/helper";

export const ORDER_STORAGE_KEY = "admin_orders";

export const defaultOrders = [
  {
    _id: "demo-order-1",
    orderId: "EZ-1001",
    customer: { name: "Rahul Sharma" },
    products: [{ name: "Wireless Mouse", quantity: 1 }],
    totalAmount: "799",
    status: "active",
    createdAt: "2026-04-12",
  },
  {
    _id: "demo-order-2",
    orderId: "EZ-1002",
    customer: { name: "Priya Verma" },
    products: [{ name: "Bluetooth Speaker", quantity: 2 }],
    totalAmount: "2499",
    status: "inactive",
    createdAt: "2026-04-13",
  },
  {
    _id: "demo-order-3",
    orderId: "EZ-1003",
    customer: { name: "Amit Kumar" },
    products: [{ name: "Smart Watch", quantity: 1 }],
    totalAmount: "3199",
    status: "active",
    createdAt: "2026-04-14",
  },
];

export const getStoredOrders = () => {
  const storedOrders = getItem(ORDER_STORAGE_KEY);

  if (Array.isArray(storedOrders) && storedOrders.length > 0) {
    return storedOrders;
  }

  setItem(ORDER_STORAGE_KEY, defaultOrders);
  return defaultOrders;
};

export const saveOrders = (orders) => {
  setItem(ORDER_STORAGE_KEY, orders);
};

export const getOrderById = (orderId) => {
  const orders = getStoredOrders();
  return orders.find((order) => order._id === orderId);
};

export const generateOrderId = (orders) => {
  const nextNumber = orders.length + 1001;
  return `EZ-${nextNumber}`;
};
