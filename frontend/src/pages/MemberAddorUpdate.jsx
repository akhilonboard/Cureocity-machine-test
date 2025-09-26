import { useForm } from "react-hook-form";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import axiosInstance from "../axios/axios";
import { useState } from "react";

function MemberAddorUpdate() {
  const params =  useParams();
  const {register,handleSubmit,formState:{errors}} = useForm();
  const [loading,setLoading] =  useState(false);
  const navigate = useNavigate();
  const action = params.id ? "Update" : "Add";
  console.log(params);

  async function onSubmit(data) {
    try {
        setLoading(true);
       await axiosInstance.post('auth/register/members', data);
        toast.success("Member added successfully");
        navigate("/members");
    } catch (error) {
        console.log(error);
        toast.error("Failed to add member");
    }finally{
        setLoading(false);
    }
  }
    
  
    return (<div>
        <div className="flex p-4 justify-between">
            <h1 className="text-2xl font-bold">{action} Member</h1>
            <Link to="/members/create" className="ml-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-800">Members</Link>
        </div>
        <div className="flex items-center justify-center ">
    <div className="px-8 py-6 mt-4 text-left bg-white shadow-lg w-1/2">
      <h3 className="text-2xl font-bold text-center">{action} Member</h3>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mt-4">
          <div>
            <label className="block" htmlFor="email">Email</label>
            <input type="text" placeholder="Email"
              className="w-full px-4 py-2 mt-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-600"
              {...register("email",{
                required:{
                  value: true, message: "Email is required"
                } , 
                pattern:{
                  value: /^\S+@\S+$/i, message: "Invalid email address"
                }
              })}/>
            {errors.email && <span className="text-red-600">{errors.email.message}</span>}
          </div>
          <div>
            <label className="block" htmlFor="firstName">First Name</label>
            <input type="text" placeholder="First Name"
              className="w-full px-4 py-2 mt-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-600"
               {...register("firstName", { required: true })}/>
            {errors.firstName && <span className="text-red-600">First Name is required</span>}
          </div>
          <div>
            <label className="block" htmlFor="lastName">Last Name</label>
            <input type="text" placeholder="Last Name"
              className="w-full px-4 py-2 mt-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-600"
              {...register("lastName", { required: true })}/>
            {errors.firstName && <span className="text-red-600">Last Name is required</span>}
          </div>
          <div className="mt-4">
            <label className="block">Password</label>
            <input type="password" placeholder="Password"
              className="w-full px-4 py-2 mt-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-600"
              {...register("password", { required: true })}
              />
            {errors.password && <span className="text-red-600">Password is required</span>}
          </div>
          <div className="flex items-baseline justify-between">
            <button className="px-6 py-2 mt-4 text-white bg-blue-600 rounded-lg hover:bg-blue-900" type="submit">
                {loading ? "Loading..." : action}
            </button>
           
          </div>
        </div>
      </form>
    </div>
  </div>
    </div>);
}

export default MemberAddorUpdate;