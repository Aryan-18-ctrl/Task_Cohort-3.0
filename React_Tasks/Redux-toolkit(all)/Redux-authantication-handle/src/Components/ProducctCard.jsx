import React from "react";
import {
  Star,
  ShoppingCart,
  Tag,
  PackageCheck,
} from "lucide-react";

const ProductCard = ({ product }) => {
  const {
    title,
    brand,
    category,
    price,
    rating,
    discountPercentage,
    stock,
    availabilityStatus,
    thumbnail,
    images,
  } = product;

  // Use thumbnail first, otherwise use the first image
  const productImage = thumbnail || images?.[0];

  // Final price after discount
  const discountedPrice =
    price - (price * discountPercentage) / 100;

  return (
    <article className="group overflow-hidden rounded-2xl border border-[#352A54] bg-[#1E1730] transition duration-300 hover:-translate-y-2 hover:border-[#2FE6D6]/50 hover:shadow-[0_15px_40px_rgba(47,230,214,0.12)] cursor-pointer">
      
      {/* Product Image */}
      <div className="relative flex h-64 items-center justify-center overflow-hidden bg-[#291F45] p-6">
        <img
          src={productImage}
          alt={title}
          loading="lazy"
          className="h-full w-full object-contain transition duration-500 group-hover:scale-110"
        />

        {/* Discount Badge */}
        {discountPercentage > 0 && (
          <span className="absolute left-4 top-4 rounded-full bg-[#FF3D8A] px-3 py-1 text-xs font-bold text-white">
            {Math.round(discountPercentage)}% OFF
          </span>
        )}

        {/* Stock Status */}
        <span
          className={`absolute right-4 top-4 flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
            stock > 0
              ? "bg-[#2FE6D6]/15 text-[#2FE6D6]"
              : "bg-red-500/15 text-red-400"
          }`}
        >
          <PackageCheck size={13} />
          {availabilityStatus}
        </span>
      </div>

      {/* Product Information */}
      <div className="p-5">
        
        {/* Brand and Category */}
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="rounded-md bg-[#291F45] px-2.5 py-1 text-xs font-semibold capitalize text-[#9A93B5]">
            {category}
          </span>

          <span className="text-xs font-medium text-[#2FE6D6]">
            {brand}
          </span>
        </div>

        {/* Product Title */}
        <h2 className="min-h-12 text-base font-bold leading-6 text-[#F1EEF9] transition group-hover:text-[#2FE6D6]">
          {title}
        </h2>

        {/* Rating */}
        <div className="mt-3 flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-lg bg-[#291F45] px-2.5 py-1">
            <Star
              size={15}
              className="fill-[#FF3D8A] text-[#FF3D8A]"
            />

            <span className="text-sm font-semibold text-[#F1EEF9]">
              {rating?.toFixed(1)}
            </span>
          </div>

          <span className="text-xs text-[#9A93B5]">
            {stock} items available
          </span>
        </div>

        {/* Price and Cart Button */}
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#352A54] pt-4">
          
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold text-[#F1EEF9]">
                ${discountedPrice.toFixed(2)}
              </span>

              <span className="text-xs text-[#9A93B5] line-through">
                ${price}
              </span>
            </div>

            <div className="mt-1 flex items-center gap-1 text-xs text-[#FF3D8A]">
              <Tag size={12} />
              Save ${(price - discountedPrice).toFixed(2)}
            </div>
          </div>

          <button
            className="flex cursor-pointer items-center gap-2 rounded-xl bg-[#2FE6D6] px-4 py-3 text-sm font-bold text-[#120E1B] transition hover:scale-105 hover:bg-[#F1EEF9]"
          >
            <ShoppingCart size={17} />
            Add
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;