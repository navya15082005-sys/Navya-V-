import React, { useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, Phone, MapPin, FileText, Upload, CreditCard, ChevronRight, LogOut, ShieldCheck, Star, GraduationCap, BookOpen, Briefcase } from "lucide-react";
import { Link } from "react-router-dom";

export default function Profile() {
  const [user, setUser] = useState({
    name: "Navya",
    email: "navya15082005@gmail.com",
    phone: "9035969774",
    location: "Karnataka, India",
    subscription: "Free",
    resume: null as string | null
  });

  const [stats, setStats] = useState([
    { label: "Lessons Completed", value: localStorage.getItem("lessonsCompleted") || "12", icon: GraduationCap },
    { label: "Stories Read", value: localStorage.getItem("storiesRead") || "45", icon: BookOpen },
    { label: "Jobs Applied", value: localStorage.getItem("jobsApplied") || "8", icon: Briefcase },
  ]);

  // Update stats when component mounts or localStorage changes
  React.useEffect(() => {
    setStats([
      { label: "Lessons Completed", value: localStorage.getItem("lessonsCompleted") || "12", icon: GraduationCap },
      { label: "Stories Read", value: localStorage.getItem("storiesRead") || "45", icon: BookOpen },
      { label: "Jobs Applied", value: localStorage.getItem("jobsApplied") || "8", icon: Briefcase },
    ]);
  }, []);

  const handleResumeUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUser(prev => ({ ...prev, resume: file.name }));
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10 pb-20">
      {/* Header */}
      <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm flex flex-col md:flex-row items-center gap-8">
        <div className="w-24 h-24 bg-orange-500 rounded-full flex items-center justify-center text-white text-4xl font-bold border-4 border-white shadow-xl">
          {user.name.charAt(0)}
        </div>
        <div className="flex-1 text-center md:text-left space-y-2">
          <h1 className="text-3xl font-bold text-gray-900">{user.name}</h1>
          <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm text-gray-400">
            <div className="flex items-center gap-1"><Mail className="h-4 w-4" /> {user.email}</div>
            <div className="flex items-center gap-1"><Phone className="h-4 w-4" /> {user.phone}</div>
            <div className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {user.location}</div>
          </div>
        </div>
        <Link to="/pricing" className="px-6 py-3 bg-orange-500 text-white rounded-2xl font-bold hover:bg-orange-600 transition-all shadow-lg shadow-orange-500/20">
          Upgrade Plan
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-[2rem] p-6 border border-gray-100 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center">
              <stat.icon className="h-6 w-6 text-orange-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Subscription Status */}
      <div className="bg-black rounded-[2.5rem] p-8 text-white relative overflow-hidden">
        <div className="relative z-10 flex justify-between items-center">
          <div className="space-y-2">
            <p className="text-gray-400 text-xs uppercase tracking-widest font-bold">Current Plan</p>
            <h2 className="text-3xl font-bold flex items-center gap-2">
              {user.subscription} Plan <ShieldCheck className="h-6 w-6 text-orange-500" />
            </h2>
            <p className="text-gray-500 text-sm">Upgrade to Silver, Gold, or Platinum for full access.</p>
          </div>
          <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center">
            <CreditCard className="h-8 w-8 text-orange-500" />
          </div>
        </div>
        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/5 rounded-full blur-3xl" />
      </div>

      {/* Resume Section */}
      <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <FileText className="h-5 w-5 text-orange-500" /> My Resume
          </h2>
          <Link to="/resume" className="text-sm font-bold text-orange-500 hover:underline">
            Use AI Builder
          </Link>
        </div>
        <div className="p-8 border-2 border-dashed border-gray-100 rounded-[2rem] flex flex-col items-center justify-center space-y-4 bg-gray-50/50 hover:bg-gray-50 transition-colors group">
          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-gray-400 group-hover:text-orange-500 shadow-sm transition-colors">
            {user.resume ? <FileText className="h-8 w-8" /> : <Upload className="h-8 w-8" />}
          </div>
          <div className="text-center">
            <p className="font-bold text-gray-900">{user.resume || "Upload your resume"}</p>
            <p className="text-xs text-gray-400 mt-1">PDF, DOCX up to 5MB</p>
          </div>
          <label className="px-6 py-2 bg-black text-white rounded-xl text-sm font-bold cursor-pointer hover:bg-gray-800 transition-all">
            Browse Files
            <input type="file" className="hidden" onChange={handleResumeUpload} accept=".pdf,.docx" />
          </label>
        </div>
      </div>

      {/* Settings List */}
      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
        {[
          { label: "Account Settings", icon: User },
          { label: "Payment History", icon: CreditCard },
          { label: "Help & Support", icon: ShieldCheck },
          { label: "Logout", icon: LogOut, color: "text-red-500" },
        ].map((item, idx) => (
          <button
            key={item.label}
            className={`w-full p-6 flex items-center justify-between hover:bg-gray-50 transition-colors ${
              idx !== 3 ? "border-b border-gray-100" : ""
            }`}
          >
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.color ? "bg-red-50" : "bg-gray-50"}`}>
                <item.icon className={`h-5 w-5 ${item.color || "text-gray-400"}`} />
              </div>
              <span className={`font-bold ${item.color || "text-gray-900"}`}>{item.label}</span>
            </div>
            <ChevronRight className="h-5 w-5 text-gray-300" />
          </button>
        ))}
      </div>
    </div>
  );
}
