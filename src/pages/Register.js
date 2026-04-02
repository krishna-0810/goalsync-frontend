import { useState } from "react";
import { register } from "../services/api";
import { useNavigate, Link } from "react-router-dom";
import { UserPlus, Mail, Lock, User, ArrowRight } from "lucide-react";
import { Button, Input, Card } from "../components/uiElements";

function Register() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errorText, setErrorText] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorText("");

    if (user.password !== user.confirmPassword) {
      setErrorText("Passwords do not match.");
      setIsLoading(false);
      return;
    }

    try {
      const { name, email, password } = user;
      await register({ name, email, password });
      navigate("/");
    } catch (error) {
      console.log(error);
      setErrorText("Registration failed. Email might already be in use.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-blend-soft-light py-10">
      
      <Card className="w-full max-w-[420px] p-8 relative z-10 border border-white/60 shadow-2xl shadow-indigo-100/50 bg-white/80 backdrop-blur-xl rounded-2xl">
        
        {/* Header Elements */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-indigo-200">
            <UserPlus className="text-white w-7 h-7" />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-2 tracking-tight">Create Account</h2>
          <p className="text-gray-500 text-sm font-medium">Join GoalSync to start achieving</p>
        </div>

        {/* Error Message */}
        {errorText && (
          <div className="mb-6 p-3.5 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm flex items-start gap-2.5">
            <div className="mt-0.5 font-bold bg-red-100 text-red-600 w-5 h-5 rounded-full flex items-center justify-center text-xs shrink-0">!</div>
            <p className="font-medium">{errorText}</p>
          </div>
        )}

        {/* Registration Form */}
        <form onSubmit={handleRegister} className="space-y-4">
          
          <Input 
            label="Full Name"
            icon={User}
            type="text"
            required
            placeholder="John Doe"
            value={user.name}
            onChange={(e) => setUser({ ...user, name: e.target.value })}
            className="bg-gray-50/50 focus:bg-white transition-colors"
          />

          <Input 
            label="Email Address"
            icon={Mail}
            type="email"
            required
            placeholder="you@example.com"
            value={user.email}
            onChange={(e) => setUser({ ...user, email: e.target.value })}
            className="bg-gray-50/50 focus:bg-white transition-colors"
          />

          <Input 
            label="Password"
            icon={Lock}
            type="password"
            required
            placeholder="Create a strong password"
            value={user.password}
            onChange={(e) => setUser({ ...user, password: e.target.value })}
            className="bg-gray-50/50 focus:bg-white transition-colors"
          />

          <Input 
            label="Confirm Password"
            icon={Lock}
            type="password"
            required
            placeholder="Confirm your password"
            value={user.confirmPassword}
            onChange={(e) => setUser({ ...user, confirmPassword: e.target.value })}
            className="bg-gray-50/50 focus:bg-white transition-colors"
          />

          <div className="pt-2">
            <Button 
              type="submit" 
              className="w-full py-2.5 flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-lg shadow-indigo-200 border-0 rounded-xl font-semibold text-sm transition-all"
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
              ) : (
                <>
                  Create Account
                  <ArrowRight className="w-4 h-4 ml-1" />
                </>
              )}
            </Button>
          </div>

        </form>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500 font-medium">
            Already have an account?{' '}
            <Link to="/" className="text-indigo-600 hover:text-indigo-700 font-bold transition-colors">
              Sign in
            </Link>
          </p>
        </div>

      </Card>
    </div>
  );
}

export default Register;