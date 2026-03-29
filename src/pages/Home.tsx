import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Briefcase, Clock, MapPin, ArrowRight, Star, Zap, GraduationCap, Trophy } from "lucide-react";

const RECOMMENDED_JOBS = [
  { id: 1, title: "Junior Web Developer", company: "TechFlow", location: "Remote", salary: "₹45k - ₹60k", type: "Full-time" },
  { id: 2, title: "Product Designer", company: "CreativeEdge", location: "Remote", salary: "₹55k - ₹80k", type: "Full-time" },
];

const WFH_JOBS = [
  { id: 3, title: "Customer Support Executive", company: "HelpDesk", location: "Remote", salary: "₹20k - ₹35k", type: "WFH" },
  { id: 4, title: "Data Entry Specialist", company: "SwiftData", location: "Remote", salary: "₹15k - ₹25k", type: "WFH" },
];

const INTERNSHIPS = [
  { id: 5, title: "Marketing Intern", company: "BrandBoost", location: "Remote", stipend: "₹10k", duration: "3 Months" },
  { id: 6, title: "UI/UX Intern", company: "DesignHub", location: "Remote", stipend: "₹12k", duration: "6 Months" },
];

function JobCard(props: any) {
  const { job } = props;
  return (
    <Link to={`/search?q=${job.title}`}>
      <motion.div
        whileHover={{ y: -4 }}
        className="p-5 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all h-full"
      >
        <div className="flex justify-between items-start mb-4">
          <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center">
            <Briefcase className="h-5 w-5 text-orange-500" />
          </div>
          <span className="px-2 py-1 bg-gray-50 text-gray-400 text-[10px] font-bold uppercase rounded">
            {job.type || "Internship"}
          </span>
        </div>
        <h3 className="font-bold text-gray-900 mb-1">{job.title}</h3>
        <p className="text-sm text-gray-500 mb-4">{job.company}</p>
        <div className="flex items-center gap-3 text-xs text-gray-400">
          <div className="flex items-center gap-1">
            <MapPin className="h-3 w-3" /> {job.location}
          </div>
          <div className="flex items-center gap-1">
            <Zap className="h-3 w-3 text-orange-400" /> {job.salary || job.stipend}
          </div>
        </div>
      </motion.div>
    </Link>
  );
}

export default function Home() {
  return (
    <div className="space-y-10 pb-10">
      {/* Hero */}
      <section className="bg-orange-500 rounded-[2rem] p-8 text-white relative overflow-hidden">
        <div className="relative z-10 max-w-lg">
          <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-4">
            ✨ Start Your Career <br /> From Anywhere
          </h1>
          <p className="text-orange-100 mb-8">
            Find the best remote jobs, internships, and educational stories tailored for your growth.
          </p>
          <Link to="/search" className="inline-flex items-center px-6 py-3 bg-white text-orange-500 rounded-full font-bold hover:bg-orange-50 transition-colors">
            Explore Jobs <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
      </section>

      {/* Recommended Jobs */}
      <section className="space-y-4">
        <div className="flex justify-between items-center px-2">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Star className="h-5 w-5 text-orange-500 fill-orange-500" /> Recommended Jobs
          </h2>
          <Link to="/search" className="text-sm text-orange-500 font-bold">See All</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {RECOMMENDED_JOBS.map(job => <JobCard key={job.id} job={job} />)}
        </div>
      </section>

      {/* WFH Jobs */}
      <section className="space-y-4">
        <div className="flex justify-between items-center px-2">
          <h2 className="text-xl font-bold">Latest WFH Jobs</h2>
          <Link to="/search" className="text-sm text-orange-500 font-bold">See All</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {WFH_JOBS.map(job => <JobCard key={job.id} job={job} />)}
        </div>
      </section>

      {/* Exam Prep */}
      <section className="space-y-4">
        <div className="flex justify-between items-center px-2">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Trophy className="h-5 w-5 text-orange-500" /> JEE & NEET Prep
          </h2>
          <Link to="/exams" className="text-sm text-orange-500 font-bold">Start Prep</Link>
        </div>
        <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl font-bold">Ready for the Challenge?</h3>
            <p className="text-gray-500">Access mock tests, previous papers, and expert modules for JEE & NEET.</p>
          </div>
          <Link to="/exams" className="px-8 py-3 bg-black text-white rounded-2xl font-bold hover:bg-gray-800 transition-all shadow-lg">
            Explore Exam Hub
          </Link>
        </div>
      </section>

      {/* Internships */}
      <section className="space-y-4">
        <div className="flex justify-between items-center px-2">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-orange-500" /> Internships
          </h2>
          <Link to="/search" className="text-sm text-orange-500 font-bold">See All</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {INTERNSHIPS.map(job => <JobCard key={job.id} job={job} />)}
        </div>
      </section>
    </div>
  );
}
