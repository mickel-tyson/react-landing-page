function Navbar(){
    return(
        <nav className="bg-gray-900 text-white px-8 py-4 shadow-lg">
            <ul className="flex gap-8 font-semibold">
                <li className="hover:text-blue-400 cursor-pointer transition">Home</li>
                <li className="hover:text-blue-400 cursor-pointer transition">About</li>
                <li className="hover:text-blue-400 cursor-pointer transition">Contact</li>
                <li className="hover:text-blue-400 cursor-pointer transition">Services</li>
            </ul>
        </nav>
    );
}
export default Navbar;