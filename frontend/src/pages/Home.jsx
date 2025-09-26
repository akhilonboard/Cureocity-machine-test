import { useEffect } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom"
import { toast } from "react-toastify";

function Home() {
    const navigate = useNavigate();
    function logOut() {
        localStorage.clear();
        navigate("/login");
        toast.success("Logged out successfully");
    }
    useEffect(()=>{
     navigate("/members");
    },[])
    return (
        <div>
            <nav className="p-4 bg-blue-600 text-white flex justify-between items-center">
                <h1 className="text-2xl font-bold">ShopKaro</h1>
                <p className="mt-2">Welcome to ShopKaro!</p>
                <div>
                    <Link to="/members" className="mr-4 hover:underline">Members</Link>
                    <Link to="/items" className="mr-4 hover:underline">Items</Link>
                    <Link to="/shopping-lists" className="mr-4 hover:underline">Shopping Lists</Link>
                    <button className="bg-white text-blue-600 px-4 py-2 rounded hover:bg-gray-200"
                        onClick={logOut}
                    >Logout</button>
                </div>
            </nav>
            <Outlet />
        </div>
    )
}

export default Home