import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import axiosInstance from "../axios/axios";

function Members() {
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(false);
    async function fetchMembers() {

        try {
            setLoading(true);
            const response = await axiosInstance.get("/auth/members");
            setMembers(response.data.data);
        } catch (error) {
            console.log(error);
            toast.error("Failed to fetch members");
        }finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchMembers();
    }, [])

    return (<div >
        <div className="flex p-4 justify-between">
            <h1 className="text-2xl font-bold">Members</h1>
            <Link to="/members/create" className="ml-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-800">Add Member</Link>
        </div>
       {!loading && <div className="overflow-x-auto">
            <table className="min-w-full bg-white">
                <thead>
                    <tr>
                        <th className="py-2 px-4 border-b">Email</th>
                        <th className="py-2 px-4 border-b">First Name</th>
                        <th className="py-2 px-4 border-b">Last Name</th>
                        <th className="py-2 px-4 border-b">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {members.map((member) => (
                        <tr key={member.id}>
                            <td className="py-2 px-4 border-b">{member.email}</td>
                            <td className="py-2 px-4 border-b">{member.firstName}</td>
                            <td className="py-2 px-4 border-b">{member.lastName}</td>
                            <td className="py-2 px-4 border-b">
                                <button className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-700 mr-2">Edit</button>
                                <button className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-700" >Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>}
        {loading && <div className="flex justify-center items-center h-64">
            <div className="loader ease-linear rounded-full border-8 border-t-8 border-gray-200 h-16 w-16"></div>
        </div>} 
    </div>);
}

export default Members;