import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area'
import { cn } from '@/lib/utils'
import { Heart } from 'lucide-react'

const Product = () => {
  return (
    <div className="mt-5">
      <p className="text-lg font-extrabold">Flash Sale</p>
      <ScrollArea>
        <div className="flex items-center gap-5 mt-3">
          {['All', 'Newest', 'Popular', 'Bedroom'].map((category, idx) => (
            <div
              key={idx}
              className={cn(
                'px-4 py-1.5  rounded-full bg-input/40',
                category == 'Newest' && 'bg-indigo-700 text-white',
              )}
            >
              <p className="font-bold">{category}</p>
            </div>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>

      <div className="grid grid-cols-2 mt-3 gap-3">
        <div className="shadow-sm rounded-xl">
          <div className=" relative p-3 ">
            <img
              className="size-[90%]"
              src="https://i.pinimg.com/736x/d9/7c/29/d97c29bffc9413fd7bcdec5527d3afb4.jpg"
              alt=""
            />
            <div className=" absolute  top-3 right-3">
              <Heart size={20} />
            </div>
          </div>
          <div className="px-3 pb-3">
            <p className="font-medium text-sm">Product 1</p>
            <p className="font-bold ">100000 MMK</p>
          </div>
        </div>
        <div className="shadow-sm rounded-xl">
          <div className=" relative p-3 ">
            <img
              className="size-[90%]"
              src="https://i.pinimg.com/736x/d9/7c/29/d97c29bffc9413fd7bcdec5527d3afb4.jpg"
              alt=""
            />
            <div className=" absolute  top-3 right-3">
              <Heart size={20} />
            </div>
          </div>
          <div className="px-3 pb-3">
            <p className="font-medium text-sm">Product 1</p>
            <p className="font-bold">100000 MMK</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Product
