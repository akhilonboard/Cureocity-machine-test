import {Routes, Route} from "react-router-dom";
import {lazy,Suspense} from "react";

const Login = lazy(() => import("../pages/login"));
const Home = lazy(() => import("../pages/Home"));
const Register = lazy(() => import("../pages/Register"));
const Members = lazy(() => import("../pages/Members"));
const MembersAddorUpdate = lazy(() => import("../pages/MemberAddorUpdate"));
export default function CustomRouter() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
        <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<Home />} >
            <Route path="/members" element={<Members/>} />
            <Route path="/members/create" element={<MembersAddorUpdate/>} />
            <Route path="/members/update/:id" element={<MembersAddorUpdate/>} />
             <Route path="/items" element={<h1>Members add</h1>} />
             <Route path="/items/create" element={<h1>Members add</h1>} />
             <Route path="/shopping-lists/create" element={<h1>Members add</h1>} />
             <Route path="/shopping-lists" element={<h1>Members add</h1>} />
            </Route>   
            <Route path="/register" element={<Register/>} />
             <Route path="*" element={<h1 className="text-2xl font-bold text-center">404 Not Found</h1>} />
        </Routes>
        </Suspense>
    )
}