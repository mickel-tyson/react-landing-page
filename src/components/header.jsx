import Navbar from "./Navbar."; 
import Button from "./button";      
function Header(){
    return(
        <div className="bg-gray-800 text-white p-4">
            <h1 className="text-2xl font-bold bg-green-500 text-white">logo</h1>
            <Navbar />
            <Button />  
        </div>
    );
}
export default Header;