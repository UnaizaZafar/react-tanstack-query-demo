"use client";
import Link from "next/link";

// Static order data
const orders = [
  {
    id: "ORD-001",
    date: "2024-01-15",
    status: "Delivered",
    total: 449.98,
    items: [
      { name: "Wireless Headphones", quantity: 1, price: 299.99 },
      { name: "USB-C Hub", quantity: 1, price: 49.99 },
      { name: "Wireless Mouse", quantity: 2, price: 39.99 },
    ],
    shippingAddress: "123 Main St, New York, NY 10001",
  },
  {
    id: "ORD-002",
    date: "2024-01-20",
    status: "Shipped",
    total: 399.99,
    items: [
      { name: "Smart Watch", quantity: 1, price: 399.99 },
    ],
    shippingAddress: "456 Oak Ave, Los Angeles, CA 90001",
  },
  {
    id: "ORD-003",
    date: "2024-01-25",
    status: "Processing",
    total: 229.98,
    items: [
      { name: "Laptop Stand", quantity: 1, price: 79.99 },
      { name: "Mechanical Keyboard", quantity: 1, price: 149.99 },
    ],
    shippingAddress: "789 Pine Rd, Chicago, IL 60601",
  },
  {
    id: "ORD-004",
    date: "2024-01-28",
    status: "Pending",
    total: 89.98,
    items: [
      { name: "USB-C Hub", quantity: 1, price: 49.99 },
      { name: "Wireless Mouse", quantity: 1, price: 39.99 },
    ],
    shippingAddress: "321 Elm St, Houston, TX 77001",
  },
];

const statusColors = {
  Delivered: "bg-green-100 text-green-800 border-green-200",
  Shipped: "bg-blue-100 text-blue-800 border-blue-200",
  Processing: "bg-yellow-100 text-yellow-800 border-yellow-200",
  Pending: "bg-gray-100 text-gray-800 border-gray-200",
};

export default function OrdersPage() {
  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const deliveredOrders = orders.filter((o) => o.status === "Delivered").length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Orders</h1>
            <p className="text-gray-600">View and manage your order history</p>
          </div>
          <Link
            href="/dashboard"
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            Back to Dashboard
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Orders</p>
                <p className="text-3xl font-bold text-gray-900">{totalOrders}</p>
              </div>
              <div className="text-4xl">📦</div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Revenue</p>
                <p className="text-3xl font-bold text-gray-900">${totalRevenue.toFixed(2)}</p>
              </div>
              <div className="text-4xl">💰</div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Delivered</p>
                <p className="text-3xl font-bold text-gray-900">{deliveredOrders}</p>
              </div>
              <div className="text-4xl">✅</div>
            </div>
          </div>
        </div>

        {/* Orders List */}
        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-xl shadow-lg p-6 border border-gray-200 hover:shadow-xl transition-shadow"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    Order {order.id}
                  </h3>
                  <p className="text-sm text-gray-600">
                    Placed on {new Date(order.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
                <div className="flex items-center gap-4 mt-2 md:mt-0">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium border ${
                      statusColors[order.status as keyof typeof statusColors]
                    }`}
                  >
                    {order.status}
                  </span>
                  <span className="text-2xl font-bold text-purple-600">
                    ${order.total.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4 mt-4">
                <h4 className="font-semibold text-gray-900 mb-3">Order Items:</h4>
                <div className="space-y-2">
                  {order.items.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between text-sm bg-gray-50 p-3 rounded"
                    >
                      <span className="text-gray-700">
                        {item.name} × {item.quantity}
                      </span>
                      <span className="font-medium text-gray-900">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-600">
                  <span className="font-medium">Shipping to:</span> {order.shippingAddress}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

