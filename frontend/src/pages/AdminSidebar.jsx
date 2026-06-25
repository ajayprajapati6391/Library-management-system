import React from "react";
import { Link } from "react-router-dom";
import {
    LayoutDashboard,
    ArrowRightCircle,
    ArrowLeftCircle,
    Book,
    BookPlus,
    Users,
    UserPlus,
} from "lucide-react";

const AdminSidebar = () => {
    return (
        <aside className="w-full bg-slate-900 text-white">
            <ul className="flex flex-col md:flex-row md:items-center gap-2 md:gap-8 p-3">

                <li>
                    <Link
                        to="/"
                        className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-slate-800"
                    >
                        <LayoutDashboard size={18} />
                        Dashboard
                    </Link>
                </li>

                <li>
                    <Link
                        to="/admindashboard/assign-book"
                        className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-slate-800"
                    >
                        <ArrowRightCircle size={18} />
                        Assign Book
                    </Link>
                </li>

                <li>
                    <Link
                        to="/admindashboard/return-book"
                        className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-slate-800"
                    >
                        <ArrowLeftCircle size={18} />
                        Return Book
                    </Link>
                </li>

                <li>
                    <Link
                        to="/admindashboard/books"
                        className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-slate-800"
                    >
                        <Book size={18} />
                        Books
                    </Link>
                </li>

                <li>
                    <Link
                        to="/admindashboard/add-book"
                        className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-slate-800"
                    >
                        <BookPlus size={18} />
                        Add Book
                    </Link>
                </li>

                <li>
                    <Link
                        to="/admindashboard/users"
                        className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-slate-800"
                    >
                        <Users size={18} />
                        Users
                    </Link>
                </li>

                <li>
                    <Link
                        to="/admindashboard/add-user"
                        className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-slate-800"
                    >
                        <UserPlus size={18} />
                        Add User
                    </Link>
                </li>

            </ul>
        </aside>


    );
};

export default AdminSidebar;