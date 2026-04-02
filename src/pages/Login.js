import { useState } from "react";
import { login } from "../services/api";
import { useNavigate, Link } from "react-router-dom";
import { LogIn, Mail, Lock, ArrowRight, Eye, EyeOff } from "lucide-react";
import { Button, Input, Card } from "../components/uiElements";
import { motion } from "framer-motion";

function Login() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    email: "",
    password: ""
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // Validation errors
  const [errors, setErrors] = useState({});
  const [globalError, setGlobalError] = useState("");

  const validateForm = () => {
    const newErrors = {};
    if (!user.email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(user.email)) newErrors.email = "Email is invalid";
    
    if (!user.password) newErrors.password = "Password is required";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    setGlobalError("");

    try {
      const res = await login(user);
      if (res.data) {
        localStorage.setItem("user", JSON.stringify(res.data));
        navigate("/dashboard");
      } else {
        setGlobalError("Invalid login credentials.");
      }
    } catch(error) {
      console.log(error);
      setGlobalError("Login failed. Please check your connection.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Decorative background blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-purple-200/50 blur-[100px]" />
        <div className="absolute top-[60%] -right-[10%] w-[40%] h-[60%] rounded-full bg-blue-200/50 blur-[100px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-[420px] z-10"
      >
        <Card className="p-8 border border-white/60 shadow-2xl shadow-indigo-100/50 bg-white/80 backdrop-blur-xl rounded-2xl">
          
          {/* Header */}
          <div className="text-center mb-8">
            <motion.div 
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-indigo-200"
            >
              <LogIn className="text-white w-7 h-7" />
            </motion.div>
            <h2 className="text-3xl font-extrabold text-gray-900 mb-2 tracking-tight">Welcome Back</h2>
            <p className="text-sm text-gray-500 font-medium">Sign in to your account</p>
          </div>

          {/* Global Error Message */}
          {globalError && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }} 
              animate={{ opacity: 1, height: 'auto' }} 
              className="mb-6 p-3.5 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm flex items-start gap-2.5"
            >
              <div className="mt-0.5 font-bold bg-red-100 text-red-600 w-5 h-5 rounded-full flex items-center justify-center text-xs shrink-0">!</div>
              <p className="font-medium">{globalError}</p>
            </motion.div>
          )}

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-5" noValidate>
            
            <div className="space-y-1">
              <Input 
                label="Email Address"
                icon={Mail}
                type="email"
                placeholder="you@example.com"
                value={user.email}
                error={errors.email}
                onChange={(e) => {
                  setUser({...user, email: e.target.value});
                  if (errors.email) setErrors({...errors, email: null});
                }}
                className="bg-gray-50/50 focus:bg-white transition-colors"
              />
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between mb-1.5">
                 <label className="block text-sm font-medium text-gray-700">Password</label>
                 <Link to="/forgot-password" className="text-xs text-indigo-600 hover:text-indigo-700 font-semibold transition-colors">
                    Forgot Password?
                 </Link>
              </div>
              <Input 
                icon={Lock}
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={user.password}
                error={errors.password}
                onChange={(e) => {
                  setUser({...user, password: e.target.value});
                  if (errors.password) setErrors({...errors, password: null});
                }}
                className="bg-gray-50/50 focus:bg-white transition-colors"
                rightElement={
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="p-1.5 text-gray-400 hover:text-gray-600 focus:outline-none transition-colors rounded-md"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                }
              />
            </div>

            <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }} className="pt-2">
              <Button 
                type="submit" 
                className="w-full py-2.5 flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-lg shadow-indigo-200 border-0 rounded-xl font-semibold text-sm transition-all"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                ) : (
                  <>
                    Sign In
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </>
                )}
              </Button>
            </motion.div>

          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500 font-medium">
              Don't have an account?{' '}
              <Link to="/register" className="text-indigo-600 hover:text-indigo-700 font-bold transition-colors">
                Create one
              </Link>
            </p>
          </div>

        </Card>
      </motion.div>
    </div>
  );
}

export default Login;