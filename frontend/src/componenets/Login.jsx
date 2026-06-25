import { useState, useContext } from "react";
import axios, { create } from "axios";
import { useNavigate } from "react-router-dom";
import {createPortal} from 'react-dom'
const Login = ({ setShowLogin, setShowSignup }) => {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });
    const [error, setError] = useState('')
    const navigate = useNavigate()
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post(`http://localhost:5000/login`, formData, { withCredentials: true })
            if (response.status === 200)
                if (response.data.role === 'Admin'){
                    setShowLogin(false)
                    const name=response.data.name
                    
                    navigate('/admindashboard',{name})
                }
                else
                    navigate('/userdashboard', { name: response?.data?.name })
        } catch (err) {
            setError(err.response?.data?.message ||
                "Login failed");
        }
    };

    return createPortal(
        <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4"
            
            style={{
                position: 'fixed',
                top: 0,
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
                    onClick={() => setShowLogin(false)}
                    className=" w-8 h-8 flex items-center justify-center rounded-full bg-red-500 text-white hover:bg-red-600 transition duration-300"
                >
                    ✕
                </button>
                <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
                    Login
                </h1>

                <form onSubmit={handleSubmit} className="space-y-4 flex flex-col gap-10">
                    {/* Email */}
                    <input
                        type="email"
                        name="email"
                        placeholder="Enter Email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    />

                    {/* Password */}
                    <input
                        type="password"
                        name="password"
                        placeholder="Enter Password"
                        value={formData.password}
                        onChange={handleChange}
                        className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    />

                    {/* Login Button */}
                    <button
                        type="submit"
                        className="w-full rounded-lg bg-blue-600 text-white py-3  hover:bg-blue-700 transition"
                    >
                        Login
                    </button>
                </form>

                <p className="text-center text-gray-600 mt-4">
                    Don't have an account?
                    <span className="text-blue-600 cursor-pointer ml-1 hover:underline" onClick={() =>{setShowSignup(true), setShowLogin(false)}}>
                        Register
                    </span>
                </p>
                <p className="text-center text-red-700">{error}</p>
            </div>
        </div>,
        document.body
    );
};

export default Login;