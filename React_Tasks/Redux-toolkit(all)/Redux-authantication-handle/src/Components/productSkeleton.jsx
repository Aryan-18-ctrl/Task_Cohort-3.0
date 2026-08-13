import React from "react";

const ProductSkeleton = () => {
return ( <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse overflow-hidden rounded-2xl border border-[#352A54] bg-[#1E1730]"
        >
          {/* Image Skeleton */}
          <div className="h-60 bg-[#291F45] sm:h-64" />

          {/* Content Skeleton */}
          <div className="space-y-4 p-4 sm:p-5">
            
            {/* Category and Brand */}
            <div className="flex items-center justify-between gap-3">
              <div className="h-7 w-20 rounded-md bg-[#352A54]" />
              <div className="h-4 w-16 rounded bg-[#352A54]" />
            </div>

            {/* Product Title */}
            <div className="space-y-2">
              <div className="h-5 w-full rounded bg-[#352A54]" />
              <div className="h-5 w-3/4 rounded bg-[#352A54]" />
            </div>

            {/* Rating and Stock */}
            <div className="flex items-center gap-3">
              <div className="h-8 w-16 rounded-lg bg-[#352A54]" />
              <div className="h-4 w-24 rounded bg-[#352A54]" />
            </div>

            {/* Price and Button */}
            <div className="flex items-end justify-between gap-4 border-t border-[#352A54] pt-4">
              <div className="space-y-2">
                <div className="h-6 w-20 rounded bg-[#352A54]" />
                <div className="h-4 w-16 rounded bg-[#352A54]" />
              </div>

              <div className="h-11 w-28 rounded-xl bg-[#352A54]" />
            </div>
          </div>
        </div>
      ))}
    </div>

);
};

export default ProductSkeleton;
