import React from 'react'
// import Navbar from '../componets/Navbar'
// import Footer from '../componets/Footer'
import { Link, useNavigate } from 'react-router-dom'
import { useForm, type SubmitHandler } from 'react-hook-form'
import { authApi } from '../Features/Api/AuthApi'
import { Toaster, toast } from 'sonner'

type RegisterFormValues = {
    first_name: string
    last_name: string
    email: string
    phone_number: string
    password: string
}

const Register: React.FC = () => {
    const [registerUser, { isLoading }] = authApi.useRegisterUserMutation();
    const { register, handleSubmit, formState: { errors } } = useForm<RegisterFormValues>();
    const navigate = useNavigate();

    const handleSubmitForm: SubmitHandler<RegisterFormValues> = async (data) => {
        try {
            console.log('Sending registration data:', data);
            const response = await registerUser(data).unwrap();
            console.log('Registration successful:', response);
            toast.success('Account created successfully!');
            navigate('/login');
        } catch (error: any) {
            console.error('Full error object:', error);
            console.error('Error status:', error?.status);
            console.error('Error message:', error?.error);
            
            let errorMessage = 'Registration failed. Please try again.';
            
            if (error?.status === 'FETCH_ERROR') {
                errorMessage = 'Cannot connect to server. Please check if the backend is running and accessible.';
            } else if (error?.data?.error) {
                errorMessage = error.data.error;
            } else if (error?.error) {
                errorMessage = error.error;
            }
            
            toast.error(errorMessage);
        }
    };

    // Rest of your JSX remains the same...
    return (
        <div className="min-h-screen flex flex-col">
            <Toaster position="top-right" richColors />
            {/* <Navbar /> */}
            <div className="min-h-screen bg-gray-50 flex items-center justify-center py-4 px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-white rounded-3xl overflow-hidden w-full max-w-6xl shadow-2xl">
                    {/* Form Section */}
                    <div className="flex items-center justify-center p-8">
                        <div className="w-full max-w-96 bg-white rounded-2xl p-8">
                            <div className="text-center mb-6">
                                <h2 className="text-3xl font-bold text-green-800 mb-1">
                                    Join our TasteBite Family
                                </h2>
                                <p className="text-gray-500 text-base">
                                    Create your account
                                </p>
                            </div>
                            
                            <form className="flex flex-col gap-5" onSubmit={handleSubmit(handleSubmitForm)}>
                                {/* First Row - First Name & Last Name */}
                                <div className="flex gap-4">
                                    <div className="flex-1">
                                        <label className="block text-sm font-medium text-gray-700 mb-1.5" htmlFor="first_name">
                                            First Name
                                        </label>
                                        <input
                                            {...register('first_name', { 
                                                required: "First name is required", 
                                                minLength: { value: 2, message: "First name must be at least 2 characters" } 
                                            })}
                                            type="text"
                                            id="first_name"
                                            placeholder="First Name"
                                            className="w-full px-3 py-3 border border-gray-300 rounded-lg text-sm bg-transparent transition-all duration-300 outline-none focus:border-green-800 focus:ring-2 focus:ring-green-100"
                                        />
                                        {errors.first_name && (
                                            <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                                                {errors.first_name.message}
                                            </p>
                                        )}
                                    </div>
                                    <div className="flex-1">
                                        <label className="block text-sm font-medium text-gray-700 mb-1.5" htmlFor="last_name">
                                            Last Name
                                        </label>
                                        <input
                                            {...register('last_name', { 
                                                required: "Last name is required", 
                                                minLength: { value: 2, message: "Last name must be at least 2 characters" } 
                                            })}
                                            type="text"
                                            id="last_name"
                                            placeholder="Last Name"
                                            className="w-full px-3 py-3 border border-gray-300 rounded-lg text-sm bg-transparent transition-all duration-300 outline-none focus:border-green-800 focus:ring-2 focus:ring-green-100"
                                        />
                                        {errors.last_name && (
                                            <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                                                {errors.last_name.message}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                {/* Email Field */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5" htmlFor="email">
                                        Email
                                    </label>
                                    <input
                                        {...register('email', { 
                                            required: "Email is required", 
                                            pattern: { value: /^\S+@\S+\.\S+$/i, message: "Invalid email address" } 
                                        })}
                                        type="email"
                                        id="email"
                                        placeholder="Email address"
                                        className="w-full px-3 py-3 border border-gray-300 rounded-lg text-sm bg-transparent transition-all duration-300 outline-none focus:border-green-800 focus:ring-2 focus:ring-green-100"
                                    />
                                    {errors.email && (
                                        <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                                            {errors.email.message}
                                        </p>
                                    )}
                                </div>

                                {/* Phone Number Field */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5" htmlFor="phone_number">
                                        Phone Number
                                    </label>
                                    <input
                                        {...register('phone_number', { 
                                            required: "Phone number is required", 
                                            pattern: { value: /^[0-9]{10,15}$/, message: "Phone number must be 10-15 digits" } 
                                        })}
                                        type="tel"
                                        id="phone_number"
                                        placeholder="Phone Number"
                                        className="w-full px-3 py-3 border border-gray-300 rounded-lg text-sm bg-transparent transition-all duration-300 outline-none focus:border-green-800 focus:ring-2 focus:ring-green-100"
                                    />
                                    {errors.phone_number && (
                                        <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                                            {errors.phone_number.message}
                                        </p>
                                    )}
                                </div>

                                {/* Password Field */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5" htmlFor="password">
                                        Password
                                    </label>
                                    <input
                                        {...register('password', { 
                                            required: "Password is required", 
                                            minLength: { value: 6, message: "Password must be at least 6 characters" } 
                                        })}
                                        type="password"
                                        id="password"
                                        placeholder="Password"
                                        className="w-full px-3 py-3 border border-gray-300 rounded-lg text-sm bg-transparent transition-all duration-300 outline-none focus:border-green-800 focus:ring-2 focus:ring-green-100"
                                    />
                                    {errors.password && (
                                        <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                                            {errors.password.message}
                                        </p>
                                    )}
                                </div>

                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="bg-green-800 hover:bg-green-900 text-white px-4 py-4 border-none rounded-lg text-base font-semibold cursor-pointer transition-all duration-300 mt-2 shadow-md hover:shadow-lg w-full disabled:bg-gray-400 disabled:cursor-not-allowed"
                                >
                                    {isLoading ? (
                                        <span className="flex items-center justify-center gap-2">
                                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                            Creating Account...
                                        </span>
                                    ) : (
                                        'Create Account'
                                    )}
                                </button>

                                <div className="flex flex-col gap-2 text-center mt-4">
                                    <Link to="/" className="text-green-800 no-underline flex items-center justify-center gap-1 text-sm hover:text-green-900">
                                        <span role="img" aria-label="home">🏡</span> Go to HomePage
                                    </Link>
                                    <Link to="/login" className="text-amber-600 no-underline flex items-center justify-center gap-1 text-sm hover:text-amber-700">
                                        Already have an account? Login
                                    </Link>
                                </div>
                            </form>
                        </div>
                    </div>
                    
                    {/* Image Section */}
                    <div className="flex items-center justify-center bg-blue-50 p-8">
                        <div className="w-full max-w-96 h-96 bg-gradient-to-br from-green-100 to-blue-100 rounded-2xl flex items-center justify-center">
                            <div className="text-center text-green-800">
                                <div className="text-6xl mb-4">👨‍🍳</div>
                                <h3 className="text-2xl font-bold mb-2">Join Our Family</h3>
                                <p className="text-green-600">Create your account and start your culinary journey</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* <Footer /> */}
        </div>
    )
}

export default Register