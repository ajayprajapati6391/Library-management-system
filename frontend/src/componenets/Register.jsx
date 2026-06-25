import { useState } from "react";
import axios from 'axios';
import { createPortal } from "react-dom";

const Register = ({ setShowLogin, setShowSignup }) => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        course: "",
        password: "",
        confirmPassword: "",
    });

    const [error, setError] = useState('')
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            alert("Passwords do not match!");
            return;
        }
        try {
            const response = await axios.post(`http://localhost:5000/signup`, formData)
            console.log(response?.data?.message)
            if (response.data.success){
               setShowSignup(false)
               setShowLogin(true)
            }

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Registration failed"
            );

        }
    };

    return createPortal(
        <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4"
        
            style={{
                position: 'fixed',
                top: 30,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}
        >
            <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">
                <button
                    onClick={() => setShowSignup(false)}
                    className=" w-8 h-8 flex items-center justify-center rounded-full bg-red-500 text-white hover:bg-red-600 transition duration-300"
                >
                    ✕
                </button>
                <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
                    Registration Form
                </h1>

                <form onSubmit={handleSubmit} className="space-y-4 flex flex-col gap-3" >
                    {/* Name */}
                    <input
                        type="text"
                        name="name"
                        placeholder="Enter Name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full h-10 border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                        required

                    />

                    {/* Email */}
                    <input
                        type="email"
                        name="email"
                        placeholder="Enter Email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full h-12 border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    />

                    {/* Course */}
                    <input
                        type="text"
                        name="course"
                        placeholder="Enter Course (BCA, MCA...)"
                        value={formData.course}
                        onChange={handleChange}
                        className="w-full h-12 border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    />

                    {/* Password */}
                    <input
                        type="password"
                        name="password"
                        placeholder="Enter Password"
                        value={formData.password}
                        onChange={handleChange}
                        className="w-full h-12 border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    />

                    {/* Confirm Password */}
                    <input
                        type="password"
                        name="confirmPassword"
                        placeholder="Confirm Password"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        className="w-full h-12 border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    />

                    <button
                        type="submit"
                        className="w-full h-12 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
                    >
                        Register
                    </button>
                </form>
                <p className="text-center mt-3">If Already have a account ?<span className="text-blue-700 cursor-pointer" onClick={() => { setShowLogin(true), setShowSignup (false)}}>Login</span></p>
                <p className="text-center text-red-700">{error}</p>
            </div>
        </div>,
        document.body
    );
};

export default Register;