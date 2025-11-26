"use client";
import { useRouter } from "next/navigation";
import Link from "next/link";

// Static product data
const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    description: "Premium noise-cancelling wireless headphones with 30-hour battery life",
    price: 299.99,
    category: "Electronics",
    inStock: true,
    rating: 4.8,
    image: "🎧",
  },
  {
    id: 2,
    name: "Smart Watch",
    description: "Fitness tracking smartwatch with heart rate monitor and GPS",
    price: 399.99,
    category: "Electronics",
    inStock: true,
    rating: 4.6,
    image: "⌚",
  },
  {
    id: 3,
    name: "Laptop Stand",
    description: "Ergonomic aluminum laptop stand with adjustable height",
    price: 79.99,
    category: "Accessories",
    inStock: true,
    rating: 4.7,
    image: "💻",
  },
  {
    id: 4,
    name: "Mechanical Keyboard",
    description: "RGB backlit mechanical keyboard with Cherry MX switches",
    price: 149.99,
    category: "Accessories",
    inStock: false,
    rating: 4.9,
    image: "⌨️",
  },
  {
    id: 5,
    name: "USB-C Hub",
    description: "7-in-1 USB-C hub with HDMI, USB 3.0, and SD card reader",
    price: 49.99,
    category: "Accessories",
    inStock: true,
    rating: 4.5,
    image: "🔌",
  },
  {
    id: 6,
    name: "Wireless Mouse",
    description: "Ergonomic wireless mouse with 2-year battery life",
    price: 39.99,
    category: "Accessories",
    inStock: true,
    rating: 4.4,
    image: "🖱️",
  },
];

export default function ProductsPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Products</h1>
            <p className="text-gray-600">Browse our collection of premium products</p>
          </div>
          <Link
            href="/dashboard"
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Back to Dashboard
          </Link>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-6 border border-gray-200"
            >
              <div className="text-6xl mb-4 text-center">{product.image}</div>
              <div className="mb-4">
                <span className="px-2 py-1 bg-indigo-100 text-indigo-800 text-xs font-semibold rounded">
                  {product.category}
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
              
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <span className="text-yellow-500 mr-1">⭐</span>
                  <span className="text-sm font-medium text-gray-700">{product.rating}</span>
                </div>
                <span
                  className={`px-2 py-1 rounded text-xs font-medium ${
                    product.inStock
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {product.inStock ? "In Stock" : "Out of Stock"}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-indigo-600">
                  ${product.price.toFixed(2)}
                </span>
                <button
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    product.inStock
                      ? "bg-indigo-600 text-white hover:bg-indigo-700"
                      : "bg-gray-300 text-gray-500 cursor-not-allowed"
                  }`}
                  disabled={!product.inStock}
                >
                  {product.inStock ? "Add to Cart" : "Sold Out"}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-8 bg-white rounded-xl shadow-lg p-6 border border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Product Statistics</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-3xl font-bold text-indigo-600">{products.length}</div>
              <div className="text-sm text-gray-600 mt-1">Total Products</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-3xl font-bold text-green-600">
                {products.filter((p) => p.inStock).length}
              </div>
              <div className="text-sm text-gray-600 mt-1">In Stock</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-3xl font-bold text-purple-600">
                ${products.reduce((sum, p) => sum + p.price, 0).toFixed(2)}
              </div>
              <div className="text-sm text-gray-600 mt-1">Total Value</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

