import React from "react";
import { Link } from "react-router-dom";
import { UserPlus, Pencil, Trash2, Users } from "lucide-react";
import { useEffect, useState } from "react";
import axios from "axios";
const UsersPage = () => {
    const [users, setUsers] = useState([]);
    useEffect(() => {
        fetchUser()
    })

    const fetchUser = async () => {
        try {

            const response = await axios.get(`http://localhost:5000/get-member`)
            setUsers(response?.data?.a)
            console.log(response.data);
        } catch (err) {
            console.log(err);

        }

    }

    return (
        <main className="p-4 md:p-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                <h1 className="flex items-center gap-2 text-2xl md:text-3xl font-bold text-slate-800">
                    <Users size={30} />
                    User Management
                </h1>

                <Link
                    to="/add-user"
                    className="flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-5 py-3 rounded-xl transition"
                >
                    <UserPlus size={18} />
                    Add New User
                </Link>
            </div>

            {/* Table Card */}
            <div className="bg-white rounded-2xl shadow-md overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[900px]">
                        <thead>
                            <tr className=" bg-slate-900 text-white">
                                <th className="px-4 py-4 text-left">User</th>
                                <th className="px-4 py-4 text-left">Email</th>
                                <th className="px-4 py-4 text-left">course</th>
                                <th className="px-4 py-4 text-left">Joined</th>
                            </tr>
                        </thead>

                        <tbody>
                            {users.map((user) => (
                                <tr
                                    key={user.id}
                                    className="border-b hover:bg-slate-50 transition"
                                >

                                    <td className="px-4 py-4">
                                        <span className="font-semibold text-slate-800">
                                            {user.name}
                                        </span>
                                    </td>

                                    <td className="px-4 py-4 text-slate-600">
                                        {user.email}
                                    </td>

                                    <td className="px-4 py-4">
                                        <span className="px-3 py-1 rounded-full text-sm font-medium">
                                            {user.course}
                                        </span>
                                    </td>

                                    <td className="px-4 py-4">
                                        <span className="px-3 py-1 rounded-full text-sm font-medium">
                                            {user.status}
                                        </span>
                                    </td>

                                    <td className="px-4 py-4 text-slate-600">
                                        <span className="px-3 py-1 rounded-full text-sm font-medium">
                                        {new Date(user.date).toLocaleDateString()}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </main>
    );
};

export default UsersPage;