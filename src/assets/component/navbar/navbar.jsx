import { Menu, XCircle } from "lucide-react"
import Links from "./links"
import { useState } from "react";

const navItems = [
  { id: 1, name: "Home", path: "/" },
  { id: 2, name: "About Us", path: "/about" },
  { id: 3, name: "Blogs", path: "/blogs" },
  { id: 4, name: "Contact Us", path: "/contact" }
];
const Navbar = () => {
  const [open , setOpen] = useState(!true)
  const links = navItems.map(navLink => <Links key={navLink.id} navLink = {navLink}></Links>)
    return (
        <nav className="w-11/12 mx-auto flex justify-between items-center pt-5" onClick={() => setOpen(!open)}>
          <div className="flex gap-10 items-center">
            {
              open ? <XCircle className="md:hidden"></XCircle> : <Menu className="md:hidden"></Menu>
            }
            <ul className={`md:hidden absolute top-18 p-4 rounded shadow shadow-indigo-500 ${open ? "block" : "hidden"} bg-white text-indigo-500`}>
              {
                links
              }
            </ul>
            <h2 className="btn text-3xl">Navbar</h2>
          </div>
          <ul className="md:flex hidden gap-5 items-center">
            {
              links
            }
          </ul>
          <div>
            <button className="btn btn-primary text-white">Login</button>
          </div>
        </nav>
    )
}
export default Navbar