import React from "react";

const Footer = () => {
    return (
        <footer className="bg-white border-t border-slate-200 py-4 mt-6">
            <div className="flex flex-col md:flex-row items-center justify-between px-6">

                <p className="text-sm text-slate-500">
                    © 2026 Library Management System. All Rights Reserved.
                </p>

                <div className="flex gap-4 mt-2 md:mt-0">
                    <a
                        href="#"
                        className="text-sm text-slate-600 hover:text-indigo-600 transition"
                    >
                        Privacy Policy
                    </a>

                    <a
                        href="#"
                        className="text-sm text-slate-600 hover:text-indigo-600 transition"
                    >
                        Terms
                    </a>

                    <a
                        href="#"
                        className="text-sm text-slate-600 hover:text-indigo-600 transition"
                    >
                        Contact
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;