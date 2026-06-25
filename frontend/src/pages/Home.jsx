import React from "react";

const Home = () => {
    return (
        <div className="min-h-screen bg-gray-100">
            {/* Hero Section */}
            <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center gap-10">

                {/* Left Content */}
                <div className="md:w-1/2">
                    <h1 className="text-5xl font-bold text-slate-900 mb-4">
                        Welcome to Library Management System
                    </h1>

                    <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                        Manage books, users, and borrowing records efficiently with our
                        modern Library Management System. Designed to simplify library
                        operations, track issued books, and provide a seamless experience
                        for both librarians and students.
                    </p>

                    <div className="flex gap-4">
                        <button className="bg-slate-900 text-white px-6 py-3 rounded-lg hover:bg-slate-700 transition">
                            Explore Books
                        </button>

                        <button className="border border-slate-900 text-slate-900 px-6 py-3 rounded-lg hover:bg-slate-900 hover:text-white transition">
                            Learn More
                        </button>
                    </div>
                </div>

                {/* Right Image */}
                <div className="md:w-1/2">
                    <img
                        src="lb.jfif"
                        alt="Library"
                        className="w-full rounded-2xl shadow-xl"
                    />
                </div>
            </div>

            {/* Features Section */}
            <div className="bg-white py-12">
                <div className="max-w-6xl mx-auto px-6">
                    <h2 className="text-3xl font-bold text-center mb-10">
                        Key Features
                    </h2>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-gray-100 p-6 rounded-xl shadow">
                            <h3 className="text-xl font-semibold mb-3">
                                Book Management
                            </h3>
                            <p className="text-gray-600">
                                Easily add, update, and manage library books in one place.
                            </p>
                        </div>

                        <div className="bg-gray-100 p-6 rounded-xl shadow">
                            <h3 className="text-xl font-semibold mb-3">
                                User Management
                            </h3>
                            <p className="text-gray-600">
                                Maintain student and librarian records efficiently.
                            </p>
                        </div>

                        <div className="bg-gray-100 p-6 rounded-xl shadow">
                            <h3 className="text-xl font-semibold mb-3">
                                Issue & Return
                            </h3>
                            <p className="text-gray-600">
                                Track issued books and returns with real-time updates.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;