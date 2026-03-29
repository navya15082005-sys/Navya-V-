import { useState } from "react";
import { motion } from "motion/react";
import { FileText, Plus, Trash2, Download, Sparkles, Loader2, CheckCircle2 } from "lucide-react";
import { generateResumeSuggestions } from "../services/gemini";
import jsPDF from "jspdf";

export default function ResumeBuilder() {
  const [resume, setResume] = useState({
    fullName: "",
    email: "",
    phone: "",
    summary: "",
    experience: [{ title: "", company: "", duration: "", description: "" }],
    education: [{ school: "", degree: "", year: "" }],
    skills: ""
  });

  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAddExperience = () => {
    setResume({
      ...resume,
      experience: [...resume.experience, { title: "", company: "", duration: "", description: "" }]
    });
  };

  const handleAddEducation = () => {
    setResume({
      ...resume,
      education: [...resume.education, { school: "", degree: "", year: "" }]
    });
  };

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    try {
      const result = await generateResumeSuggestions(resume);
      setSuggestions(result);
    } catch (error) {
      console.error(error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const downloadPDF = () => {
    const doc = new jsPDF();
    let y = 20;

    doc.setFontSize(22);
    doc.text(resume.fullName || "Your Name", 20, y);
    y += 10;

    doc.setFontSize(10);
    doc.text(`${resume.email} | ${resume.phone}`, 20, y);
    y += 15;

    doc.setFontSize(14);
    doc.text("Professional Summary", 20, y);
    y += 7;
    doc.setFontSize(10);
    const summaryLines = doc.splitTextToSize(resume.summary, 170);
    doc.text(summaryLines, 20, y);
    y += (summaryLines.length * 5) + 10;

    doc.setFontSize(14);
    doc.text("Experience", 20, y);
    y += 7;
    resume.experience.forEach(exp => {
      doc.setFontSize(12);
      doc.text(`${exp.title} at ${exp.company}`, 20, y);
      y += 5;
      doc.setFontSize(10);
      doc.text(exp.duration, 20, y);
      y += 5;
      const descLines = doc.splitTextToSize(exp.description, 170);
      doc.text(descLines, 20, y);
      y += (descLines.length * 5) + 7;
    });

    doc.save("resume.pdf");
  };

  return (
    <div className="max-w-5xl mx-auto space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">ATS Resume Builder</h1>
          <p className="text-gray-500">Create a professional resume that gets past the robots.</p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={handleAnalyze}
            disabled={isAnalyzing}
            className="px-6 py-3 bg-white border border-gray-200 text-black rounded-xl font-bold hover:bg-gray-50 transition-all flex items-center space-x-2"
          >
            {isAnalyzing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4 text-purple-500" />}
            <span>AI Suggestions</span>
          </button>
          <button
            onClick={downloadPDF}
            className="px-6 py-3 bg-black text-white rounded-xl font-bold hover:bg-gray-800 transition-all flex items-center space-x-2"
          >
            <Download className="h-4 w-4" />
            <span>Download PDF</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Editor */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-[2.5rem] border border-gray-100 p-8 space-y-8">
            <section className="space-y-4">
              <h2 className="text-xl font-bold flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                  <FileText className="h-4 w-4" />
                </div>
                <span>Personal Info</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  value={resume.fullName}
                  onChange={(e) => setResume({ ...resume, fullName: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/5"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  value={resume.email}
                  onChange={(e) => setResume({ ...resume, email: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/5"
                />
                <input
                  type="text"
                  placeholder="Phone Number"
                  value={resume.phone}
                  onChange={(e) => setResume({ ...resume, phone: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/5"
                />
              </div>
              <textarea
                placeholder="Professional Summary"
                value={resume.summary}
                onChange={(e) => setResume({ ...resume, summary: e.target.value })}
                rows={3}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/5 resize-none"
              />
            </section>

            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">Experience</h2>
                <button onClick={handleAddExperience} className="text-sm font-bold text-blue-600 hover:underline flex items-center">
                  <Plus className="h-4 w-4 mr-1" /> Add More
                </button>
              </div>
              {resume.experience.map((exp, idx) => (
                <div key={idx} className="p-6 bg-gray-50 rounded-2xl space-y-4 relative group">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Job Title"
                      value={exp.title}
                      onChange={(e) => {
                        const newExp = [...resume.experience];
                        newExp[idx].title = e.target.value;
                        setResume({ ...resume, experience: newExp });
                      }}
                      className="w-full px-4 py-3 bg-white border border-gray-100 rounded-xl"
                    />
                    <input
                      type="text"
                      placeholder="Company"
                      value={exp.company}
                      onChange={(e) => {
                        const newExp = [...resume.experience];
                        newExp[idx].company = e.target.value;
                        setResume({ ...resume, experience: newExp });
                      }}
                      className="w-full px-4 py-3 bg-white border border-gray-100 rounded-xl"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Duration (e.g., Jan 2020 - Present)"
                    value={exp.duration}
                    onChange={(e) => {
                      const newExp = [...resume.experience];
                      newExp[idx].duration = e.target.value;
                      setResume({ ...resume, experience: newExp });
                    }}
                    className="w-full px-4 py-3 bg-white border border-gray-100 rounded-xl"
                  />
                  <textarea
                    placeholder="Key Achievements & Responsibilities"
                    value={exp.description}
                    onChange={(e) => {
                      const newExp = [...resume.experience];
                      newExp[idx].description = e.target.value;
                      setResume({ ...resume, experience: newExp });
                    }}
                    rows={3}
                    className="w-full px-4 py-3 bg-white border border-gray-100 rounded-xl resize-none"
                  />
                  {idx > 0 && (
                    <button
                      onClick={() => {
                        const newExp = resume.experience.filter((_, i) => i !== idx);
                        setResume({ ...resume, experience: newExp });
                      }}
                      className="absolute top-4 right-4 p-2 text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ))}
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-bold">Skills</h2>
              <textarea
                placeholder="e.g., React, TypeScript, Project Management, Customer Service (separated by commas)"
                value={resume.skills}
                onChange={(e) => setResume({ ...resume, skills: e.target.value })}
                rows={2}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/5 resize-none"
              />
            </section>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          <div className="bg-purple-50 rounded-[2.5rem] p-8 space-y-6">
            <h3 className="text-xl font-bold text-purple-900 flex items-center space-x-2">
              <Sparkles className="h-5 w-5" />
              <span>AI Suggestions</span>
            </h3>
            {suggestions.length > 0 ? (
              <ul className="space-y-4">
                {suggestions.map((s, i) => (
                  <li key={i} className="flex items-start space-x-3 text-purple-900/70 text-sm leading-relaxed">
                    <CheckCircle2 className="h-5 w-5 text-purple-500 shrink-0 mt-0.5" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-purple-900/50 text-sm italic">
                Fill out your resume and click "AI Suggestions" to get personalized tips.
              </p>
            )}
          </div>

          <div className="bg-black rounded-[2.5rem] p-8 text-white space-y-6">
            <h3 className="text-xl font-bold">ATS Tips</h3>
            <div className="space-y-4 text-sm text-gray-400">
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <p className="font-bold text-white mb-1">Use Standard Headings</p>
                <p>Stick to "Experience", "Education", and "Skills".</p>
              </div>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <p className="font-bold text-white mb-1">Keywords Matter</p>
                <p>Include specific skills mentioned in the job description.</p>
              </div>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <p className="font-bold text-white mb-1">Simple Formatting</p>
                <p>Avoid complex tables or graphics that robots can't read.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
