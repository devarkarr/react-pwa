import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  BellDot,
  ChevronDown,
  MapPin,
  Search,
  SlidersHorizontal,
} from 'lucide-react'
import Hero from './components/hero'
import Product from './components/product'

const Home = () => {
  return (
    <main className=" max-w-md mx-auto  h-screen p-4 overflow-hidden">
      <div className="flex justify-between items-center">
        <div className="space-y-1">
          <p className=" font-medium text-sm text-muted-foreground">Location</p>
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1.5">
              <MapPin size={19} />
              <p className=" font-extrabold">New York, USA</p>
              <ChevronDown />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Billing</DropdownMenuItem>
              <DropdownMenuItem>Team</DropdownMenuItem>
              <DropdownMenuItem>Subscription</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className="size-10 rounded-full bg-input/50 p-1.5 flex items-center justify-center">
          <BellDot size={21} />
        </div>
      </div>
      <div className="mt-5 mb-6 flex items-center gap-2 h-10">
        <div className="h-full w-full px-3 bg-input/40 rounded-lg flex items-center gap-2">
          <Search size={22} className="text-muted-foreground" />
          <input
            type="text"
            className=" outline-0 placeholder:font-semibold"
            placeholder="Search Furniture"
          />
        </div>
        <div className=" h-full w-12 bg-indigo-500 rounded-lg flex items-center justify-center text-white">
          <SlidersHorizontal size={22} />
        </div>
      </div>
      <Hero />

      <Product />
    </main>
  )
}

export default Home
