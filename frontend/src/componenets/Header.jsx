import React, { useState } from "react";
import {
    BookOpen,
    Search,
    User,
    LogOut,
    Menu,
} from "lucide-react";
import Login from "./Login";
const Header = ({ setShowLogin, onLoginClick }) => {
    const [menuOpen, setMenuOpen] = useState(false);
    return (
        <header className="sticky top-0 z-50 bg-gradient-to-r from-teal-900 via-teal-700 to-emerald-600 shadow-lg">
            <div className="flex items-center justify-between px-6 py-3">

                {/* Logo */}
                <div className="flex items-center gap-3">
                    <div className="bg-white/20 p-2 rounded-lg">
                        <BookOpen className="text-white" size={24} />
                    </div>

                    <div>
                        <h1 className="text-2xl font-bold text-white">
                            LMS
                        </h1>
                    </div>
                </div>

                {/* Search Bar */}
                <div className="hidden md:flex items-center bg-white/20 backdrop-blur-md px-4 py-2 rounded-xl w-[400px]">
                    <Search size={18} className="text-white" />

                    <input
                        type="text"
                        placeholder="Search books, members..."
                        className="bg-transparent outline-none ml-3 w-full text-white placeholder:text-slate-200"
                    />
                </div>

                {/* Right Section */}
                <div className="flex items-center gap-4">

                    {/* Admin */}
                    <div className="hidden md:flex items-center gap-3" onClick={() => setShowLogin(true)}>
                        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                            <User className="text-white" size={20} />
                        </div>

                        <div >
                            <h3 className="font-semibold text-white">
                                {name}
                            </h3>
                        </div>
                    </div>

                    {/* Mobile Menu */}
                    <button className="md:hidden text-white" onClick={() => setMenuOpen(!menuOpen)}>
                        <Menu size={26} />
                    </button>
                </div>
            </div>

            {/* Mobile Search */}
            {menuOpen && (
                <div className="md:hidden bg-teal-800 border-t border-teal-600">

                    {/* Search */}
                    <div className="p-4">
                        <div className="flex items-center bg-white/20 px-3 py-2 rounded-lg">
                            <Search size={18} className="text-white" />

                            <input
                                type="text"
                                placeholder="Search books, members..."
                                className="bg-transparent outline-none ml-2 w-full text-white placeholder:text-slate-200"
                            />
                        </div>
                    </div>

                    {/* Admin Info */}
                    <div className="px-4 py-3 flex items-center gap-3 border-t border-white/10" onClick={onLoginClick}>
                        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                            <User className="text-white" size={18} />
                        </div>

                        <div>
                            <h3 className="text-white font-medium">
                                Admin
                            </h3>
                        </div>
                    </div>

                </div>
            )}
        </header>
    );
};

export default Header;