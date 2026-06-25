import React, { useState } from "react";
import { Save, } from "lucide-react";
import { title } from "framer-motion/client";
import axios from "axios"

const AddBook = () => {
    const [form, setForm] = useState({
        title: '',
        author: '',
        ISBN: '',
        category: '',
        publisher: '',
        rack_no: '',
        pages: '',
        total_books: '',
        description: ''
    })
    const [mes, setMes] = useState(null)
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post(`http://localhost:5000/add-books`, form)
            setMes(response.data.message);        
            setForm({
                title: "",
                author: "",
                ISBN: "",
                category: "",
                publisher: "",
                rack_no: "",
                pages: "",
                total_books: "",
                description: "",
            });

        } catch (err) {
            console.log(err);
            setMes(
                err.response?.data?.message ||
                "Something went wrong"
            );
        }
    }
    return (
        <main className="p-4 md:p-6 bg-slate-100 min-h-screen">

            {/* Header */}
            <div className="mb-6">
                <h1 className="flex items-center gap-3 text-3xl font-bold text-slate-800">
                    Add New Book
                </h1>
            </div>

            {/* Error Alert */}
            {mes &&
                <div className="mb-6 rounded-xl border border-red-300 bg-red-100 p-4 text-red-700">

                    <h6 className="font-semibold">
                        {mes}
                    </h6>

                </div>
            }
            {/* Form */}
            <div className="bg-white rounded-2xl shadow-md p-6">
                <form className="space-y-6" onSubmit={handleSubmit}>

                    {/* Row 1 */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        <div>
                            <label className="flex items-center gap-2 mb-2 font-medium text-slate-700">
                                Book Title
                            </label>

                            <input
                                type="text"
                                placeholder="Enter Book Title"
                                required
                                name="title"
                                value={form.title}
                                onChange={handleChange}
                                className="w-full border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500"
                            />
                        </div>

                        <div>
                            <label className="flex items-center gap-2 mb-2 font-medium text-slate-700">
                                Author
                            </label>

                            <input
                                type="text"
                                placeholder="Enter Author Name"
                                required
                                name="author"
                                value={form.author}
                                onChange={handleChange}
                                className="w-full border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500"
                            />
                        </div>
                    </div>

                    {/* Row 2 */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        <div>
                            <label className="flex items-center gap-2 mb-2 font-medium text-slate-700">
                                ISBN Number
                            </label>

                            <input
                                type="text"
                                placeholder="Enter ISBN"
                                name="ISBN"
                                value={form.ISBN}
                                onChange={handleChange}
                                className="w-full border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500"
                            />
                        </div>

                        <div>
                            <label className="flex items-center gap-2 mb-2 font-medium text-slate-700">
                                Category
                            </label>

                            <select className="w-full border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500"
                                name="category"
                                value={form.category}
                                onChange={handleChange}
                            >
                                <option>Select Category</option>
                                <option>Fiction</option>
                                <option>Non-Fiction</option>
                                <option>Science</option>
                                <option>Technology</option>
                                <option>History</option>
                                <option>Biography</option>
                                <option>Mystery</option>
                                <option>Romance</option>
                            </select>
                        </div>
                    </div>

                    {/* Row 3 */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        <div>
                            <label className="flex items-center gap-2 mb-2 font-medium text-slate-700">
                                Publisher
                            </label>

                            <input
                                type="text"
                                placeholder="Publisher Name"
                                required
                                name="publisher"
                                value={form.publisher}
                                onChange={handleChange}
                                className="w-full border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500"
                            />
                        </div>

                        <div>
                            <label className="flex items-center gap-2 mb-2 font-medium text-slate-700">
                                Rack No
                            </label>

                            <input
                                type="number"
                                required
                                placeholder="Enter Rack No"
                                name="rack_no"
                                value={form.rack_no}
                                onChange={handleChange}
                                className="w-full border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500"
                            />
                        </div>
                    </div>

                    {/* Row 4 */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        <div>
                            <label className="flex items-center gap-2 mb-2 font-medium text-slate-700">
                                Number of Pages
                            </label>

                            <input
                                type="number"
                                placeholder="Pages"
                                required
                                name="pages"
                                value={form.pages}
                                onChange={handleChange}
                                className="w-full border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500"
                            />
                        </div>

                        <div>
                            <label className="flex items-center gap-2 mb-2 font-medium text-slate-700">
                                Number of Copies
                            </label>

                            <input
                                type="number"
                                min="1"
                                required
                                name="total_books"
                                value={form.total_books}
                                onChange={handleChange}
                                className="w-full border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500"
                            />
                        </div>
                    </div>

                    {/* Description */}
                    <div>
                        <label className="flex items-center gap-2 mb-2 font-medium text-slate-700">
                            Book Description
                        </label>

                        <textarea
                            rows="5"
                            placeholder="Write book description..."
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                            className="w-full border border-slate-300 rounded-xl px-4 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-teal-500"
                        />
                    </div>

                    {/* Submit Button */}
                    <div className="flex justify-end">
                        <button
                            type="submit"
                            className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-xl font-medium transition"
                        >
                            <Save size={18} />
                            Save Book
                        </button>
                    </div>

                </form>
            </div>
        </main>
    );
};

export default AddBook;