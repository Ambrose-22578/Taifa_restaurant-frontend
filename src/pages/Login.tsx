import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { toast, Toaster } from 'sonner';
import { useDispatch } from 'react-redux';
import { authApi } from '../Features/Api/AuthApi';
import { setCredentials } from '../Features/Slice/Authslice';

type LoginFormValues = {
  email: string;
  password: string;
  rememberMe: boolean;
};

const Login: React.FC = () => {
  const [loginUser, { isLoading }] = authApi.useLoginUserMutation();
  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormValues>();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  // Custom email validation
  const validateEmail = (value: string) => {
    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!value) return 'Email is required';
    if (!emailRegex.test(value)) return 'Please enter a valid email address';
    return true;
  };

  // Custom password validation
  const validatePassword = (value: string) => {
    if (!value) return 'Password is required';
    if (value.length < 6) return 'Password must be at least 6 characters';
    return true;
  };

  // Handle login form submission
  const handleLoginForm: SubmitHandler<LoginFormValues> = async (data) => {
    try {
      const response = await loginUser({
        email: data.email,
        password: data.password,
      }).unwrap();

      console.log('Login successful:', response);

      // Store user and token in Redux
      dispatch(setCredentials({ token: response.token, user: response.user }));

      toast.success('Welcome back! Login successful.');

      // Role-based navigation
      if (response.user.user_type === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/menu'); // user dashboard or menu page
      }
    } catch (error: any) {
      console.error('Login failed:', error);
      toast.error(error.data?.error || 'Login failed. Please check your credentials.');
    }
  };

  // Toggle password visibility
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Toaster position="top-right" richColors />

      <div className="flex-grow flex items-center justify-center py-10 px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-white rounded-3xl overflow-hidden w-full max-w-6xl shadow-2xl">
          
          {/* Form Section */}
          <div className="flex items-center justify-center p-8">
            <div className="w-full max-w-96 bg-white rounded-2xl p-8">
              <div className="text-center mb-6">
                <h2 className="text-3xl font-bold text-green-800 mb-2">
                  Welcome Back
                </h2>
                <p className="text-gray-500 text-base">
                  Sign in to your TasteBite account
                </p>
              </div>

              <form className="flex flex-col gap-5" onSubmit={handleSubmit(handleLoginForm)}>
                
                {/* Email Field */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                  <input
                    {...register('email', { validate: validateEmail })}
                    type="email"
                    id="email"
                    placeholder="Email address"
                    className={`w-full px-3 py-3 border rounded-lg text-sm bg-transparent transition-all duration-300 outline-none focus:ring-2 focus:ring-green-100 ${
                      errors.email ? 'border-red-500 bg-red-50' : 'border-gray-300 focus:border-green-800'
                    } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                    disabled={isLoading}
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                      <span>⚠</span>{errors.email.message}
                    </p>
                  )}
                </div>

                {/* Password Field */}
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
                  <div className="relative">
                    <input
                      {...register('password', { validate: validatePassword })}
                      type={showPassword ? 'text' : 'password'}
                      id="password"
                      placeholder="Password"
                      className={`w-full px-3 py-3 border rounded-lg text-sm bg-transparent transition-all duration-300 outline-none focus:ring-2 focus:ring-green-100 ${
                        errors.password ? 'border-red-500 bg-red-50' : 'border-gray-300 focus:border-green-800'
                      } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                      disabled={isLoading}
                    />
                    <button
                      type="button"
                      onClick={togglePasswordVisibility}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
                      disabled={isLoading}
                    >
                      {showPassword ? '👁️' : '👁️‍🗨️'}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                      <span>⚠</span>{errors.password.message}
                    </p>
                  )}
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      {...register('rememberMe')}
                      className="w-4 h-4 accent-green-800"
                      disabled={isLoading}
                    />
                    <span className="text-sm text-gray-700">Remember me</span>
                  </label>

                  <Link 
                    to="/forgot-password" 
                    className="text-amber-600 no-underline text-sm hover:text-amber-700 transition-colors"
                  >
                    Forgot your password?
                  </Link>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className={`px-4 py-4 border-none rounded-lg text-base font-semibold cursor-pointer transition-all duration-300 mt-2 shadow-md hover:shadow-lg w-full ${
                    isLoading ? 'bg-gray-400 text-gray-200 cursor-not-allowed' : 'bg-green-800 hover:bg-green-900 text-white'
                  }`}
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Signing In...
                    </div>
                  ) : (
                    'Sign In'
                  )}
                </button>

                {/* Links */}
                <div className="flex flex-col gap-2 text-center mt-4">
                  <Link 
                    to="/" 
                    className="text-green-800 no-underline flex items-center justify-center gap-1 text-sm hover:text-green-900 transition-colors"
                  >
                    <span role="img" aria-label="home">🏡</span> Go to HomePage
                  </Link>
                  <Link 
                    to="/register" 
                    className="text-amber-600 no-underline flex items-center justify-center gap-1 text-sm hover:text-amber-700 transition-colors"
                  >
                    Don't have an account? Register Now
                  </Link>
                </div>
              </form>
            </div>
          </div>

          {/* Image Section */}                    
          <div className="hidden lg:flex items-center justify-center bg-blue-50 p-4">
            <div className="w-full max-w-96 h-96 bg-gradient-to-br from-green-100 to-blue-100 rounded-2xl flex items-center justify-center">
              <div className="text-center text-green-800">
                <div className="text-6xl mb-4">🍽️</div>
                <h3 className="text-2xl font-bold mb-2">TasteBite</h3>
                <p className="text-green-600">Welcome back to your favorite dining experience</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Login;
