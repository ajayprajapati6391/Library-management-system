import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    BookOpen,
    PlusCircle,
    Pencil,
    Trash2,
} from "lucide-react";
import axios from "axios";

const Books = () => {
    const [books, setBooks] = useState([]);
    useEffect(() => {
        fetchBook();
    }, [])

    const fetchBook = async () => {
        try {
            const response = await axios.get('http://localhost:5000/get-books');
            setBooks(response?.data?.books);
        } catch (err) {
            console.log(err)
        }
    }
    return (
        <main className="p-4 md:p-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                <h1 className="flex items-center gap-2 text-2xl md:text-3xl font-bold text-slate-800">
                    <BookOpen size={30} />
                    Books Library
                </h1>

                <Link
                    to="/add-book"
                    className="flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-5 py-3 rounded-xl transition"
                >
                    <PlusCircle size={18} />
                    Add New Book
                </Link>
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block bg-white rounded-2xl shadow-md overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-slate-900 text-white">
                                <th className="px-4 py-4 text-left">Title</th>
                                <th className="px-4 py-4 text-left">Author</th>
                                <th className="px-4 py-4 text-left">Category</th>
                                <th className="px-4 py-4 text-left">ISBN</th>
                                <th className="px-4 py-4 text-left">Quntatity</th>
                                <th className="px-4 py-4 text-left">Rack No</th>
                                <th className="px-4 py-4 text-center">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {books.map((book) => (
                                <tr
                                    key={book._id}
                                    className="border-b hover:bg-slate-50"
                                >

                                    <td className="px-4 py-4 font-semibold">
                                        {book.title}
                                    </td>

                                    <td className="px-4 py-4">
                                        {book.author}
                                    </td>

                                    <td className="px-4 py-4">
                                        <span
                                            className="px-3 py-1 rounded-full text-sm"
                                        >
                                            {book.category}
                                        </span>
                                    </td>

                                    <td className="px-4 py-4 font-mono text-sm">
                                        {book.ISBN}
                                    </td>

                                    <td className="px-4 py-4">
                                        <span
                                            className="px-3 py-1 rounded-full text-sm"
                                        >
                                            {book.total_books}
                                        </span>
                                    </td>
                                    <td className="px-4 py-4">
                                        <span
                                            className="px-3 py-1 rounded-full text-sm"
                                        >
                                            {book.rack_no}
                                        </span>
                                    </td>

                                    <td className="px-4 py-4">
                                        <div className="flex justify-center gap-3">
                                            <Link
                                                to={`/edit-book/${book.id}`}
                                                className="bg-blue-100 text-blue-600 p-2 rounded-lg hover:bg-blue-200"
                                            >
                                                <Pencil size={18} />
                                            </Link>

                                            <button className="bg-red-100 text-red-600 p-2 rounded-lg hover:bg-red-200">
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden space-y-4">
                {books.map((book) => (
                    <div
                        key={book.id}
                        className="bg-white rounded-xl shadow-md p-4"
                    >
                        <div className="flex justify-between items-start mb-3">
                            <h3 className="font-bold text-lg">
                                {book.title}
                            </h3>

                            <span className="bg-blue-600 text-white px-2 py-1 rounded-full text-xs">
                                #{book.id}
                            </span>
                        </div>

                        <div className="space-y-2 text-sm">
                            <p>
                                <strong>Author:</strong> {book.author}
                            </p>

                            <p>
                                <strong>Category:</strong> {book.category}
                            </p>

                            <p>
                                <strong>ISBN:</strong> {book.isbn}
                            </p>

                            <p>
                                <strong>Status:</strong>
                                <span
                                    className={`ml-2 px-2 py-1 rounded-full text-xs ${book.status === "Available"
                                        ? "bg-green-100 text-green-700"
                                        : "bg-yellow-100 text-yellow-700"
                                        }`}
                                >
                                    {book.status}
                                </span>
                            </p>
                        </div>

                        <div className="flex gap-3 mt-4">
                            <Link
                                to={`/edit-book/${book.id}`}
                                className="flex-1 bg-blue-500 text-white text-center py-2 rounded-lg"
                            >
                                Edit
                            </Link>

                            <button className="flex-1 bg-red-500 text-white py-2 rounded-lg">
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
};

export default Books;