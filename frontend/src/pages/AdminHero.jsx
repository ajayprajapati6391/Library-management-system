import React from "react";

import {
    LayoutDashboard,
    BookOpen,
    ArrowRightCircle,
    ArrowLeftCircle,
    Users,
} from "lucide-react";
import { Routes, Route, Outlet } from "react-router-dom";
import Currently from "./Currently";
import UsersPage from "./UsersPage";
import Books from '../componenets/Books'
import AddBook from '../pages/AddBook'

const AdminHero = () => {
    return (
        <main className="p-4 md:p-6">

            {/* Page Header */}
            <div className="mb-6">
                <h1 className="flex items-center gap-2 text-3xl font-bold text-slate-800">
                    <LayoutDashboard size={30} />
                    Dashboard
                </h1>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">

                {/* Total Books */}
                <div className="bg-blue-600 text-white rounded-2xl shadow-lg p-5">
                    <BookOpen size={35} className="mb-3" />
                    <h3 className="text-lg font-semibold">Total Books</h3>
                    <p className="text-3xl font-bold mt-2">120</p>
                </div>

                {/* Assigned Books */}
                <div className="bg-orange-500 text-white rounded-2xl shadow-lg p-5">
                    <ArrowRightCircle size={35} className="mb-3" />
                    <h3 className="text-lg font-semibold">Books Assigned</h3>
                    <p className="text-3xl font-bold mt-2">45</p>
                </div>

                {/* Returned Books */}
                <div className="bg-green-600 text-white rounded-2xl shadow-lg p-5">
                    <ArrowLeftCircle size={35} className="mb-3" />
                    <h3 className="text-lg font-semibold">Books Returned</h3>
                    <p className="text-3xl font-bold mt-2">40</p>
                </div>

                {/* Users */}
                <div className="bg-cyan-600 text-white rounded-2xl shadow-lg p-5">
                    <Users size={35} className="mb-3" />
                    <h3 className="text-lg font-semibold">Users</h3>
                    <p className="text-3xl font-bold mt-2">30</p>
                </div>

            </div>

            {/* Table Section */}
            <div className="bg-white rounded-2xl shadow-md p-5">
                <Outlet/>
                <Routes>
                    <Route path="/" element={<Currently />} />
                    <Route path="/assign-book/*" />
                    <Route path="/return-book/*" />
                    <Route path="/books/" element={<Books />} />
                    <Route path="/add-book/" element={<AddBook />} />
                    <Route path="/users/" element={<UsersPage />} />
                    <Route path="/add-user" />
                </Routes>
            </div>
        </main>
    );
};

export default AdminHero;