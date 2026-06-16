import { Link, useNavigate } from "react-router";
import { Compass, Mail, Lock, User, UserCircle } from "lucide-react";
import { useState } from "react";

export function Register() {
  const navigate = useNavigate();
  const [role, setRole] = useState("traveller");

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 bg-teal-50 rounded-full flex items-center justify-center mb-4 text-teal-600">
            <Compass className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Create an account</h2>
          <p className="text-sm text-slate-500 mt-1">Join our travel community today.</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">I am a...</label>
            <div className="grid grid-cols-2 gap-4">
              <label 
                className={`flex flex-col items-center justify-center py-3 border rounded-xl cursor-pointer transition-colors ${role === 'traveller' ? 'border-teal-500 bg-teal-50 text-teal-700' : 'border-gray-200 bg-white text-slate-500 hover:bg-gray-50'}`}
                onClick={() => setRole("traveller")}
              >
                <div className="flex items-center gap-2 font-medium text-sm">
                  <UserCircle className="w-5 h-5" />
                  Traveller
                </div>
              </label>
              <label 
                className={`flex flex-col items-center justify-center py-3 border rounded-xl cursor-pointer transition-colors ${role === 'guide' ? 'border-teal-500 bg-teal-50 text-teal-700' : 'border-gray-200 bg-white text-slate-500 hover:bg-gray-50'}`}
                onClick={() => setRole("guide")}
              >
                <div className="flex items-center gap-2 font-medium text-sm">
                  <Compass className="w-5 h-5" />
                  Guide
                </div>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User className="h-5 w-5 text-gray-400" />
              </div>
              <input 
                type="text" 
                required
                placeholder="John Doe"
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-300 text-slate-900 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all sm:text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-gray-400" />
              </div>
              <input 
                type="email" 
                required
                placeholder="you@example.com"
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-300 text-slate-900 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all sm:text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input 
                  type="password" 
                  required
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-300 text-slate-900 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all sm:text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Confirm Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input 
                  type="password" 
                  required
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-300 text-slate-900 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all sm:text-sm"
                />
              </div>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition-colors mt-2"
          >
            Create account
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-slate-600">
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-teal-600 hover:text-teal-500">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
