const Currently = () => {
    const books = [
        {
            id: 1,
            title: "The Great Gatsby",
            author: "F. Scott Fitzgerald",
            category: "Fiction",
            isbn: "9780743273565",
            dueDate: "12-08-2025",
        },
        {
            id: 2,
            title: "Clean Code",
            author: "Robert C. Martin",
            category: "Technology",
            isbn: "9780132350884",
            dueDate: "15-08-2025",
        },
    ];

    return (
        <div className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-2xl font-bold text-slate-800 mb-5">
                Currently Issued Books
            </h2>

            <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                    <thead>
                        <tr className="bg-slate-900 text-white">
                            <th className="p-3 text-left">#</th>
                            <th className="p-3 text-left">Title</th>
                            <th className="p-3 text-left">Author</th>
                            <th className="p-3 text-left">Category</th>
                            <th className="p-3 text-left">ISBN</th>
                            <th className="p-3 text-left">Due Date</th>
                        </tr>
                    </thead>

                    <tbody>
                        {books.map((book) => (
                            <tr
                                key={book.id}
                                className="border-b hover:bg-slate-50"
                            >
                                <td className="p-3">
                                    <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm">
                                        {book.id}
                                    </span>
                                </td>

                                <td className="p-3 font-semibold">
                                    {book.title}
                                </td>

                                <td className="p-3">
                                    {book.author}
                                </td>

                                <td className="p-3">
                                    <span className="bg-cyan-100 text-cyan-700 px-3 py-1 rounded-full text-sm">
                                        {book.category}
                                    </span>
                                </td>

                                <td className="p-3 font-mono">
                                    {book.isbn}
                                </td>

                                <td className="p-3">
                                    <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm">
                                        {book.dueDate}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Currently;