import React from "react";
import {
  Star,
  ShoppingCart,
  Heart,
  Truck,
  PackageCheck,
  Tag,
} from "lucide-react";

const ProductCard = ({ product, onAddToCart }) => {
  const {
    id,
    title,
    brand,
    category,
    description,
    price,
    discountPercentage,
    rating,
    stock,
    availabilityStatus,
    shippingInformation,
    thumbnail,
    images,
  } = product;

  // Product image fallback
  const productImage = thumbnail || images?.[0];

  // Discount ke baad final price
  const discountedPrice =
    price - (price * discountPercentage) / 100;

  // USD to INR conversion
  const convertedPrice = Math.round(discountedPrice * 85);
  const originalPrice = Math.round(price * 85);

  const isInStock =
    stock > 0 &&
    availabilityStatus?.toLowerCase() === "in stock";

  return (
    <article className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#15151d] shadow-xl shadow-black/20 transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400/40 hover:shadow-cyan-500/10">
      
      {/* Product Image */}
      <div className="relative flex h-72 items-center justify-center overflow-hidden bg-[#0d0d12] p-6">
        
        {/* Discount Badge */}
        {discountPercentage > 0 && (
          <div className="absolute left-4 top-4 z-10 flex items-center gap-1 rounded-full bg-rose-500 px-3 py-1.5 text-xs font-bold text-white">
            <Tag size={13} />
            {discountPercentage.toFixed(0)}% OFF
          </div>
        )}

        {/* Wishlist Button */}
        <button
          className="absolute right-4 top-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-black/40 text-white backdrop-blur-md transition hover:border-rose-400 hover:bg-rose-500 hover:text-white"
          aria-label="Add to wishlist"
        >
          <Heart size={19} />
        </button>

        <img
          src={productImage}
          alt={title}
          className="h-full w-full object-contain transition duration-500 group-hover:scale-110"
        />

        {/* Stock Status */}
        <div
          className={`absolute bottom-4 left-4 rounded-full px-3 py-1.5 text-xs font-semibold ${
            isInStock
              ? "bg-emerald-500/15 text-emerald-400"
              : "bg-red-500/15 text-red-400"
          }`}
        >
          {isInStock ? "● In Stock" : "● Out of Stock"}
        </div>
      </div>

      {/* Product Details */}
      <div className="p-5">
        
        {/* Brand and Category */}
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="rounded-md bg-cyan-400/10 px-2.5 py-1 text-xs font-semibold capitalize text-cyan-400">
            {category}
          </span>

          <span className="text-xs font-medium text-zinc-500">
            {brand}
          </span>
        </div>

        {/* Product Title */}
        <h2 className="line-clamp-1 text-lg font-bold text-white">
          {title}
        </h2>

        {/* Description */}
        <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-zinc-400">
          {description}
        </p>

        {/* Rating and Reviews */}
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <div className="flex items-center gap-1 rounded-lg bg-amber-400/10 px-2 py-1">
              <Star
                size={15}
                className="fill-amber-400 text-amber-400"
              />

              <span className="text-sm font-bold text-amber-400">
                {rating?.toFixed(1)}
              </span>
            </div>

            <span className="text-xs text-zinc-500">
              Customer rating
            </span>
          </div>

          <span className="text-xs text-zinc-500">
            {stock} left
          </span>
        </div>

     
        {/* Price */}
        <div className="mt-5 flex items-end justify-between">
          <div>
            <p className="mb-1 text-xs text-zinc-500">
              Special Price
            </p>

            <div className="flex items-center gap-2">
              <span className="text-2xl font-black text-white">
                ₹{convertedPrice.toLocaleString("en-IN")}
              </span>

              {discountPercentage > 0 && (
                <span className="text-sm text-zinc-500 line-through">
                  ₹{originalPrice.toLocaleString("en-IN")}
                </span>
              )}
            </div>
          </div>

          <PackageCheck
            size={25}
            className="text-emerald-400"
          />
        </div>

        {/* Add to Cart Button */}
        <button
          disabled={!isInStock}
          onClick={() => onAddToCart?.(product)}
          className={`mt-5 flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-bold transition ${
            isInStock
              ? "cursor-pointer bg-cyan-400 text-[#071112] hover:bg-cyan-300 active:scale-[0.98]"
              : "cursor-not-allowed bg-zinc-800 text-zinc-500"
          }`}
        >
          <ShoppingCart size={19} />

          {isInStock ? "Add to Cart" : "Out of Stock"}
        </button>
      </div>
    </article>
  );
};

export default ProductCard;