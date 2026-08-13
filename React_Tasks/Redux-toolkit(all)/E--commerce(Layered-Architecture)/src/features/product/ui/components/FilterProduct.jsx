import { Search, SlidersHorizontal, ChevronDown, ClockFading } from "lucide-react";
import { useProductHook } from "../../hooks/useProductHook";
const FilterProduct = ({filterInput,setFilterInput,setCategory}) => {

  let {catList}=useProductHook()
  return (
    <section className="mb-8 rounded-2xl border border-white/10 bg-[#15151d] p-4 shadow-lg shadow-black/20 sm:p-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        
        {/* Left Side - Search Input */}
        <div className="relative w-full md:max-w-xl">
          <Search
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
          />

          <input
          value={filterInput}
          onChange={(e)=> setFilterInput(e.target.value)
            
          }
            type="text"
            placeholder="Search products..."
            className="w-full rounded-xl border border-white/10 bg-[#0d0d12] py-3.5 pl-12 pr-4 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/10"
          />
        </div>

        {/* Right Side - Category */}
        <div className="flex w-full items-center gap-3 md:w-auto">
          
          <div className="hidden items-center gap-2 text-sm font-semibold text-zinc-400 sm:flex">
            <SlidersHorizontal
              size={18}
              className="text-cyan-400"
            />

            <span>Category</span>
          </div>

          <div className="relative w-full md:w-56">
            <select
            onChange={(e)=>{
setCategory(e.target.value)
            }}
              className="w-full cursor-pointer appearance-none rounded-xl border border-white/10 bg-[#0d0d12] px-4 py-3.5 pr-11 text-sm font-medium text-zinc-300 outline-none transition focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/10"
              defaultValue=""
            >
              <option value="" disabled>
                Select category
              </option>
                <option value="all">
                All categories
              </option>
              {
                catList.data?.map((elem,idx)=>{
                  return <option value={elem.slug} key={idx}>{elem.name}</option>
                })
              }

              {/* Categories will be added later */}
            </select>

            <ChevronDown
              size={19}
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FilterProduct;