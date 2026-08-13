const ProductCardSkeleton = () => {
  return (
    <div className="animate-pulse overflow-hidden rounded-3xl border border-white/10 bg-[#15151d]">
      
      {/* Product Image Skeleton */}
      <div className="relative h-72 bg-[#0d0d12] p-6">
        
        {/* Discount Badge */}
        <div className="absolute left-4 top-4 h-7 w-20 rounded-full bg-zinc-800" />

        {/* Wishlist Button */}
        <div className="absolute right-4 top-4 h-10 w-10 rounded-full bg-zinc-800" />

        {/* Product Image */}
        <div className="mx-auto h-full w-4/5 rounded-2xl bg-zinc-800/70" />

        {/* Stock Badge */}
        <div className="absolute bottom-4 left-4 h-7 w-20 rounded-full bg-zinc-800" />
      </div>

      {/* Product Details Skeleton */}
      <div className="p-5">
        
        {/* Category and Brand */}
        <div className="mb-4 flex items-center justify-between">
          <div className="h-7 w-20 rounded-md bg-zinc-800" />
          <div className="h-4 w-16 rounded bg-zinc-800" />
        </div>

        {/* Product Title */}
        <div className="h-6 w-4/5 rounded-lg bg-zinc-800" />

        {/* Description */}
        <div className="mt-3 space-y-2">
          <div className="h-4 w-full rounded bg-zinc-800/80" />
          <div className="h-4 w-3/4 rounded bg-zinc-800/80" />
        </div>

        {/* Rating and Stock */}
        <div className="mt-5 flex items-center justify-between">
          <div className="h-8 w-28 rounded-lg bg-zinc-800" />
          <div className="h-4 w-12 rounded bg-zinc-800" />
        </div>

        {/* Shipping Box */}
        <div className="mt-4 h-11 w-full rounded-xl border border-white/5 bg-zinc-800/60" />

        {/* Price */}
        <div className="mt-5 flex items-end justify-between">
          <div>
            <div className="mb-2 h-3 w-20 rounded bg-zinc-800" />

            <div className="flex items-center gap-2">
              <div className="h-8 w-24 rounded-lg bg-zinc-800" />
              <div className="h-5 w-16 rounded bg-zinc-800/70" />
            </div>
          </div>

          <div className="h-7 w-7 rounded-lg bg-zinc-800" />
        </div>

        {/* Add to Cart Button */}
        <div className="mt-5 h-[52px] w-full rounded-xl bg-zinc-800" />
      </div>
    </div>
  );
};

export default ProductCardSkeleton;
