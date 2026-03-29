import { useState } from "react";
import { motion } from "motion/react";
import { Briefcase, MapPin, Clock, DollarSign, Search, Filter, ExternalLink, Bookmark } from "lucide-react";

const SAMPLE_JOBS = [
  {
    id: 1,
    title: "Virtual Assistant",
    company: "Global Solutions Inc.",
    location: "Remote (India)",
    salary: "₹15,000 - ₹25,000 / month",
    type: "Full-time",
    posted: "2 days ago",
    tags: ["Admin", "Customer Support"]
  },
  {
    id: 2,
    title: "Content Writer",
    company: "EduTech Media",
    location: "Remote",
    salary: "₹20,000 - ₹35,000 / month",
    type: "Contract",
    posted: "5 hours ago",
    tags: ["Writing", "SEO"]
  },
  {
    id: 3,
    title: "Data Entry Specialist",
    company: "Swift Services",
    location: "Remote",
    salary: "₹12,000 - ₹18,000 / month",
    type: "Part-time",
    posted: "1 day ago",
    tags: ["Data Entry", "Excel"]
  },
  {
    id: 4,
    title: "Social Media Manager",
    company: "Creative Agency",
    location: "Remote",
    salary: "₹25,000 - ₹45,000 / month",
    type: "Full-time",
    posted: "3 days ago",
    tags: ["Marketing", "Social Media"]
  }
];

export default function Jobs() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredJobs = SAMPLE_JOBS.filter(j => 
    j.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    j.company.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">Work From Home Jobs</h1>
          <p className="text-gray-500">Find the best remote opportunities that fit your lifestyle.</p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search jobs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-2xl w-full md:w-80 focus:outline-none focus:ring-2 focus:ring-black/5 transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {filteredJobs.map((job, idx) => (
          <motion.div
            key={job.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="group bg-white rounded-[2rem] border border-gray-100 p-6 md:p-8 hover:shadow-xl hover:shadow-gray-200/50 transition-all flex flex-col md:flex-row md:items-center justify-between gap-8"
          >
            <div className="flex items-start space-x-6">
              <div className="w-16 h-16 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center shrink-0">
                <Briefcase className="h-8 w-8" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-black transition-colors">
                    {job.title}
                  </h3>
                  <span className="px-2 py-0.5 bg-gray-100 text-gray-500 text-[10px] font-bold uppercase tracking-wider rounded">
                    {job.type}
                  </span>
                </div>
                <p className="text-gray-500 font-medium">{job.company}</p>
                <div className="flex flex-wrap gap-4 pt-2">
                  <div className="flex items-center text-sm text-gray-400">
                    <MapPin className="h-4 w-4 mr-1" /> {job.location}
                  </div>
                  <div className="flex items-center text-sm text-gray-400">
                    <DollarSign className="h-4 w-4 mr-1" /> {job.salary}
                  </div>
                  <div className="flex items-center text-sm text-gray-400">
                    <Clock className="h-4 w-4 mr-1" /> {job.posted}
                  </div>
                </div>
                <div className="flex gap-2 pt-2">
                  {job.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-gray-50 text-gray-400 text-xs font-medium rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <button className="p-4 bg-gray-50 text-gray-400 rounded-2xl hover:bg-gray-100 hover:text-black transition-all">
                <Bookmark className="h-5 w-5" />
              </button>
              <button className="flex-1 md:flex-none px-8 py-4 bg-black text-white rounded-2xl font-bold hover:bg-gray-800 transition-all flex items-center justify-center space-x-2">
                <span>Apply Now</span>
                <ExternalLink className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-orange-50 rounded-[2.5rem] p-8 md:p-12 text-center space-y-6">
        <h2 className="text-2xl font-bold text-orange-900">Don't see what you're looking for?</h2>
        <p className="text-orange-900/70 max-w-xl mx-auto">
          Subscribe to our premium plan to get instant alerts for new work-from-home jobs that match your profile.
        </p>
        <button className="px-8 py-4 bg-orange-600 text-white rounded-2xl font-bold hover:bg-orange-700 transition-colors">
          Get Job Alerts
        </button>
      </div>
    </div>
  );
}
