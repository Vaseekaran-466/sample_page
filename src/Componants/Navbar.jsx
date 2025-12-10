

const Navbar = () => {
  return (
    <div className=" ">
        <nav className="bg-amber-100 flex justify-between items-center p-6 m-0 font-extrabold">
            <h2 className="">My Products</h2>
            <ul className="flex space-x-6">
                <li className="hover:text-amber-600 font-bold"><a href="#">Home</a></li>
                <li className="hover:text-amber-600 font-bold"><a href="#">Service</a></li>
                <li className="hover:text-amber-600 font-bold"><a href="#">About</a></li>
                <li className="hover:text-amber-600 font-bold"><a href="#">Contact</a></li>
            </ul>
        </nav>
    </div>
  )
}
export default Navbar