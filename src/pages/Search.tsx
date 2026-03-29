import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Filter, Briefcase, MapPin, Zap, X, CheckCircle2 } from "lucide-react";

const ALL_JOBS = [
  { id: 1, title: "Junior Web Developer", company: "TechFlow", location: "Remote", salary: "₹45k - ₹60k", type: "Full-time" },
  { id: 2, title: "Product Designer", company: "CreativeEdge", location: "Remote", salary: "₹55k - ₹80k", type: "Full-time" },
  { id: 3, title: "Customer Support Executive", company: "HelpDesk", location: "Remote", salary: "₹20k - ₹35k", type: "WFH" },
  { id: 4, title: "Data Entry Specialist", company: "SwiftData", location: "Remote", salary: "₹15k - ₹25k", type: "WFH" },
  { id: 5, title: "Marketing Intern", company: "BrandBoost", location: "Remote", salary: "₹10k", type: "Internship" },
  { id: 6, title: "UI/UX Intern", company: "DesignHub", location: "Remote", salary: "₹12k", type: "Internship" },
];

export default function ExploreSearch() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [activeFilter, setActiveFilter] = useState("All");

  useEffect(() => {
    const q = searchParams.get("q");
    if (q) setQuery(q);
  }, [searchParams]);
  const [applyingJob, setApplyingJob] = useState<any>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const filters = ["All", "Full-time", "WFH", "Internship"];

  const [selectedJob, setSelectedJob] = useState<any>(null);

  const handleApply = (job: any) => {
    setApplyingJob(job);
    // Simulate application process
    setTimeout(() => {
      setApplyingJob(null);
      setSelectedJob(null);
      setShowSuccess(true);
      // Save to localStorage to update stats in Profile
      const appliedCount = parseInt(localStorage.getItem("jobsApplied") || "8") + 1;
      localStorage.setItem("jobsApplied", appliedCount.toString());
      setTimeout(() => setShowSuccess(false), 3000);
    }, 1500);
  };

  const filteredJobs = ALL_JOBS.filter(job => {
    const matchesQuery = job.title.toLowerCase().includes(query.toLowerCase()) || 
                        job.company.toLowerCase().includes(query.toLowerCase());
    const matchesFilter = activeFilter === "All" || job.type === activeFilter;
    return matchesQuery && matchesFilter;
  });

  return (
    <div className="space-y-8 pb-10">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold tracking-tight">Smart Search</h1>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search jobs, companies, or skills..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/10 transition-all shadow-sm"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
        {filters.map(filter => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-6 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap ${
              activeFilter === filter ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20" : "bg-white text-gray-400 border border-gray-100"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Success Toast */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 px-6 py-3 bg-green-500 text-white rounded-full font-bold shadow-xl flex items-center gap-2"
          >
            <Zap className="h-4 w-4 fill-white" />
            Application Sent Successfully!
          </motion.div>
        )}
      </AnimatePresence>

      {/* Job Details Modal */}
      <AnimatePresence>
        {selectedJob && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedJob(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-[2.5rem] w-full max-w-lg overflow-hidden shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="p-8 space-y-6">
                <div className="flex justify-between items-start">
                  <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center">
                    <Briefcase className="h-8 w-8 text-orange-500" />
                  </div>
                  <button onClick={() => setSelectedJob(null)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                    <X className="h-6 w-6 text-gray-400" />
                  </button>
                </div>
                
                <div className="space-y-2">
                  <h2 className="text-2xl font-bold text-gray-900">{selectedJob.title}</h2>
                  <p className="text-gray-500 font-medium">{selectedJob.company}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-50 rounded-2xl space-y-1">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Location</p>
                    <p className="font-bold text-gray-900 flex items-center gap-2"><MapPin className="h-4 w-4 text-orange-500" /> {selectedJob.location}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-2xl space-y-1">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Salary/Stipend</p>
                    <p className="font-bold text-gray-900 flex items-center gap-2"><Zap className="h-4 w-4 text-orange-500" /> {selectedJob.salary}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-bold text-gray-900">Job Description</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    We are looking for a passionate {selectedJob.title} to join our team at {selectedJob.company}. 
                    You will be responsible for building high-quality software solutions and collaborating with 
                    cross-functional teams to deliver exceptional user experiences.
                  </p>
                  <ul className="space-y-2 text-sm text-gray-500">
                    <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> Proficiency in modern technologies</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> Strong problem-solving skills</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> Excellent communication skills</li>
                  </ul>
                </div>

                <button 
                  onClick={() => handleApply(selectedJob)}
                  disabled={!!applyingJob}
                  className={`w-full py-4 rounded-2xl font-bold transition-all shadow-lg shadow-orange-500/20 ${
                    applyingJob?.id === selectedJob.id 
                      ? "bg-gray-100 text-gray-400 cursor-not-allowed" 
                      : "bg-orange-500 text-white hover:bg-orange-600"
                  }`}
                >
                  {applyingJob?.id === selectedJob.id ? "Applying..." : "Apply Now"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results */}
      <div className="grid grid-cols-1 gap-4">
        <AnimatePresence mode="popLayout">
          {filteredJobs.length > 0 ? (
            filteredJobs.map(job => (
              <motion.div
                key={job.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onClick={() => setSelectedJob(job)}
                className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-6 cursor-pointer group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <Briefcase className="h-6 w-6 text-orange-500" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-orange-500 transition-colors">{job.title}</h3>
                    <p className="text-sm text-gray-500">{job.company}</p>
                    <div className="flex items-center gap-4 pt-2">
                      <div className="flex items-center gap-1 text-xs text-gray-400">
                        <MapPin className="h-3 w-3" /> {job.location}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-gray-400">
                        <Zap className="h-3 w-3 text-orange-400" /> {job.salary}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="px-8 py-3 bg-black text-white rounded-xl font-bold hover:bg-gray-800 transition-all text-center min-w-[140px]">
                  View Details
                </div>
              </motion.div>
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 space-y-4"
            >
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto">
                <Search className="h-8 w-8 text-gray-300" />
              </div>
              <p className="text-gray-400">No jobs found matching your criteria.</p>
              <button
                onClick={() => { setQuery(""); setActiveFilter("All"); }}
                className="text-orange-500 font-bold"
              >
                Clear all filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
