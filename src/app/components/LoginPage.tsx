import React, { useState, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { parseStudents, STUDENTS_CSV_CONTENT, Student } from '../data/students';
import { toast } from 'sonner';
import { Lock, User, FileText, RefreshCw } from 'lucide-react';
import { motion } from 'motion/react';

interface LoginFormProps {
  onLogin: (student: Student) => void;
}

export const LoginPage: React.FC<LoginFormProps> = ({ onLogin }) => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);

  // Parse students once on component mount
  const students = useMemo(() => parseStudents(STUDENTS_CSV_CONTENT), []);

  const onSubmit = async (data: any) => {
    setLoading(true);
    
    // Simulate a small delay for better UX
    await new Promise(resolve => setTimeout(resolve, 800));
    
    try {
      const inputRoll = String(data.rollNo).trim();
      const inputName = String(data.fullName).trim().toLowerCase();
      const inputPassword = String(data.password).trim();

      const student = students.find(s => 
        s.rollno === inputRoll && 
        s.student_name.toLowerCase() === inputName && 
        s.password === inputPassword
      );

      if (student) {
        toast.success("Login Successful!");
        onLogin(student);
      } else {
        throw new Error("Invalid credentials. Please check your Roll No, Name, and Password.");
      }
      
    } catch (error: any) {
      console.error(error);
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden"
      >
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-8 text-white text-center">
          <h1 className="text-3xl font-bold mb-2">AI Karyashala</h1>
          <p className="opacity-90">Certificate Generation Portal</p>
        </div>

        <div className="p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  {...register("fullName", { required: "Full name is required" })}
                  type="text"
                  className="pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm py-2 border"
                  placeholder="As per registration"
                />
              </div>
              {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName.message as string}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Roll Number</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FileText className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  {...register("rollNo", { required: "Roll number is required" })}
                  type="text"
                  className="pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm py-2 border"
                  placeholder="e.g. 2201001"
                />
              </div>
              {errors.rollNo && <p className="text-red-500 text-xs mt-1">{errors.rollNo.message as string}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  {...register("password", { required: "Password is required" })}
                  type="password"
                  className="pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm py-2 border"
                  placeholder="••••••••"
                />
              </div>
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message as string}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full flex justify-center py-2.5 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              {loading ? (
                <>
                  <RefreshCw className="animate-spin -ml-1 mr-2 h-4 w-4" />
                  Verifying...
                </>
              ) : 'Login & Continue'}
            </button>
          </form>

          <div className="mt-4 text-center text-xs text-gray-400">
            <p>Protected System • KIET College, Kakinada</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
