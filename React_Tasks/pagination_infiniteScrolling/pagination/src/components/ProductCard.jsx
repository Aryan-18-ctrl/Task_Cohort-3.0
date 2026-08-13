import React from "react";

const ProductCard = ({ product }) => {
  return (
    <div className="rounded-xl border border-gray-200 bg-gray-800 p-4 shadow-sm transition hover:shadow-lg">
      {/* Product Image */}
      <img
        src={product.thumbnail}
        alt={product.title}
        className="h-52 w-full rounded-lg object-cover"
      />

      {/* Category */}
      <p className="mt-3 text-sm text-gray-500 capitalize">
        {product.category}
      </p>

      {/* Title */}
      <h2 className="mt-1 line-clamp-1 text-lg font-semibold">
        {product.title}
      </h2>

      {/* Brand */}
      <p className="text-sm text-gray-600">
        Brand: <span className="font-medium">{product.brand}</span>
      </p>

      {/* Description */}
      <p className="mt-2 line-clamp-2 text-sm text-gray-500">
        {product.description}
      </p>

      {/* Price & Discount */}
      <div className="mt-4 flex items-center justify-between">
        <div>
          <p className="text-xl font-bold text-indigo-600">
            ${product.price}
          </p>
          <p className="text-sm text-green-600">
            {product.discountPercentage}% OFF
          </p>
        </div>

        <div className="text-right">
          <p className="text-sm">⭐ {product.rating}</p>
          <p
            className={`text-sm font-medium ${
              product.stock > 0 ? "text-green-600" : "text-red-500"
            }`}
          >
            {product.availabilityStatus}
          </p>
        </div>
      </div>

      {/* Button */}
      <button className="mt-5 w-full rounded-lg bg-indigo-600 py-2 text-white transition hover:bg-indigo-700">
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;