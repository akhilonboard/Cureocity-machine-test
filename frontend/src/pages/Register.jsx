import { useState } from "react";
import {useForm} from "react-hook-form";
import axiosInstance from "../axios/axios";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
function Register(){
  const [loading, setLoading]  = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();
 const navigate = useNavigate();
  async function onSubmit(data) {
    try {
        setLoading(true);
        await axiosInstance.post('/auth/register', data);
        toast.success("Registration successful please login");
        navigate("/login");
    } catch (error) {
        if(error.response && error.response.data && error.response.data.message) {
            toast.error(error.response.data.message);
        } else {
            toast.error("An unexpected error occurred. Please try again.");
        }
       
    } finally {
        setLoading(false);
    }
  }
  return (<div className="flex items-center justify-center min-h-screen bg-gray-100">
    <div className="px-8 py-6 mt-4 text-left bg-white shadow-lg">
      <h3 className="text-2xl font-bold text-center">Create An Account</h3>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mt-4">
          <div>
            <label className="block" htmlFor="email">Email</label>
            <input type="text" placeholder="Email"
              className="w-full px-4 py-2 mt-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-600"
              {...register("email", { required:{
                value: true, message: "Email is required"
              } , 
              pattern:{
                value: /^\S+@\S+$/i, message: "Invalid email address"
              }})}/>
            {errors.email && <span className="text-red-600">{errors.email.message}</span>}
          </div>
          <div>
            <label className="block" htmlFor="firstName">First Name</label>
            <input type="text" placeholder="First Name"
              className="w-full px-4 py-2 mt-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-600"
              {...register("firstName", { required:{
                value: true, message: "First Name is required"
              } 
              })}/>
            {errors.firstName && <span className="text-red-600">{errors.firstName.message}</span>}
          </div>
          <div>
            <label className="block" htmlFor="lastName">Last Name</label>
            <input type="text" placeholder="Last Name"
              className="w-full px-4 py-2 mt-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-600"
              {...register("lastName", { required:{
                value: true, message: "Last Name is required"
              } 
              })}/>
            {errors.firstName && <span className="text-red-600">{errors.firstName.message}</span>}
          </div>
          <div className="mt-4">
            <label className="block">Password</label>
            <input type="password" placeholder="Password"
              className="w-full px-4 py-2 mt-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-600"
              {...register("password", { required: "Password is required" , minLength: { value: 8, message: "Password must be at least 8 characters" }})}/>
            {errors.password && <span className="text-red-600">{errors.password.message}</span>}
          </div>
          <div className="flex items-baseline justify-between">
            <button className="px-6 py-2 mt-4 text-white bg-blue-600 rounded-lg hover:bg-blue-900">{loading ? "Loading..." : "Register"}</button>
            <Link to="/register" className="text-sm text-blue-600 hover:underline">Login</Link>
           
          </div>
        </div>
      </form>
    </div>
  </div>);
}

export default Register;