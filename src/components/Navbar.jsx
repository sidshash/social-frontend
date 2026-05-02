import { ImHome } from "react-icons/im"
import { MdExplore } from "react-icons/md"

const Navbar = () => {
  return (
    <nav className="bg-black text-white flex flex-col items-center p-4 flex-[0.25]">
      <h1 className="text-3xl font-bold tracking-widest">THUNDER 🗲</h1>
      <ul className="flex flex-col space-y-4">
        <li><a href="/" className="hover:text-gray-300 flex items-center gap-2"><ImHome/> Home</a></li>
        <li><a href="/explore" className="hover:text-gray-300 flex items-center gap-2"><MdExplore/> Explore</a></li>        
      </ul>
    </nav>
  )
}

export default Navbar