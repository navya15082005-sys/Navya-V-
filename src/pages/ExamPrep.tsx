import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap, FileText, CheckCircle2, Clock, Trophy, ArrowRight, BookOpen, Bell, Search, Filter } from "lucide-react";

import YouTube from "react-youtube";

const EXAMS = [
  { 
    id: "jee", 
    name: "JEE Main & Advanced", 
    description: "Engineering entrance exam preparation with mock tests, previous papers, and subject-wise modules.", 
    color: "bg-blue-500",
    subjects: ["Physics", "Chemistry", "Maths"]
  },
  { 
    id: "neet", 
    name: "NEET UG", 
    description: "Medical entrance exam preparation with focused biology, chemistry, and physics modules.", 
    color: "bg-green-500",
    subjects: ["Physics", "Chemistry", "Biology"]
  },
];

const EXAM_LESSONS = [
  // JEE Physics
  { id: 101, exam: "jee", subject: "Physics", title: "Mechanics: Laws of Motion", videoId: "NYVMlmL0BPQ", thumbnail: "https://picsum.photos/seed/mech/800/600" },
  { id: 102, exam: "jee", subject: "Physics", title: "Electromagnetism: Gauss Law", videoId: "NYVMlmL0BPQ", thumbnail: "https://picsum.photos/seed/elec/800/600" },
  { id: 107, exam: "jee", subject: "Physics", title: "Thermodynamics: Heat & Work", videoId: "NYVMlmL0BPQ", thumbnail: "https://picsum.photos/seed/heat/800/600" },
  { id: 108, exam: "jee", subject: "Physics", title: "Optics: Wave Optics", videoId: "NYVMlmL0BPQ", thumbnail: "https://picsum.photos/seed/wopt/800/600" },
  { id: 113, exam: "jee", subject: "Physics", title: "Modern Physics: Atoms & Nuclei", videoId: "NYVMlmL0BPQ", thumbnail: "https://picsum.photos/seed/atomphy/800/600" },
  { id: 114, exam: "jee", subject: "Physics", title: "Fluid Mechanics: Bernoulli's Principle", videoId: "NYVMlmL0BPQ", thumbnail: "https://picsum.photos/seed/fluid/800/600" },
  
  // JEE Chemistry
  { id: 103, exam: "jee", subject: "Chemistry", title: "Organic: Reaction Mechanisms", videoId: "7-v_f6J_U2A", thumbnail: "https://picsum.photos/seed/org/800/600" },
  { id: 104, exam: "jee", subject: "Chemistry", title: "Physical: Thermodynamics", videoId: "7-v_f6J_U2A", thumbnail: "https://picsum.photos/seed/thermo/800/600" },
  { id: 109, exam: "jee", subject: "Chemistry", title: "Inorganic: Periodic Table", videoId: "7-v_f6J_U2A", thumbnail: "https://picsum.photos/seed/per/800/600" },
  { id: 110, exam: "jee", subject: "Chemistry", title: "Atomic Structure", videoId: "7-v_f6J_U2A", thumbnail: "https://picsum.photos/seed/atom/800/600" },
  { id: 115, exam: "jee", subject: "Chemistry", title: "Chemical Bonding: VSEPR Theory", videoId: "7-v_f6J_U2A", thumbnail: "https://picsum.photos/seed/bond/800/600" },
  { id: 116, exam: "jee", subject: "Chemistry", title: "Equilibrium: Le Chatelier's Principle", videoId: "7-v_f6J_U2A", thumbnail: "https://picsum.photos/seed/equil/800/600" },
  
  // JEE Maths
  { id: 105, exam: "jee", subject: "Maths", title: "Calculus: Limits & Continuity", videoId: "F21S9Wpi0y8", thumbnail: "https://picsum.photos/seed/calc/800/600" },
  { id: 106, exam: "jee", subject: "Maths", title: "Algebra: Complex Numbers", videoId: "F21S9Wpi0y8", thumbnail: "https://picsum.photos/seed/alg/800/600" },
  { id: 111, exam: "jee", subject: "Maths", title: "Coordinate Geometry: Circles", videoId: "F21S9Wpi0y8", thumbnail: "https://picsum.photos/seed/circ/800/600" },
  { id: 112, exam: "jee", subject: "Maths", title: "Trigonometry: Identities", videoId: "F21S9Wpi0y8", thumbnail: "https://picsum.photos/seed/trigid/800/600" },
  { id: 117, exam: "jee", subject: "Maths", title: "Vector Algebra: Dot & Cross Product", videoId: "F21S9Wpi0y8", thumbnail: "https://picsum.photos/seed/vector/800/600" },
  { id: 118, exam: "jee", subject: "Maths", title: "3D Geometry: Lines & Planes", videoId: "F21S9Wpi0y8", thumbnail: "https://picsum.photos/seed/3d/800/600" },
  
  // NEET Biology
  { id: 201, exam: "neet", subject: "Biology", title: "Human Physiology: Digestion", videoId: "URUJD5NEXC8", thumbnail: "https://picsum.photos/seed/phys/800/600" },
  { id: 202, exam: "neet", subject: "Biology", title: "Genetics: Mendelian Inheritance", videoId: "URUJD5NEXC8", thumbnail: "https://picsum.photos/seed/gen/800/600" },
  { id: 207, exam: "neet", subject: "Biology", title: "Plant Physiology: Photosynthesis", videoId: "URUJD5NEXC8", thumbnail: "https://picsum.photos/seed/photo/800/600" },
  { id: 208, exam: "neet", subject: "Biology", title: "Ecology: Ecosystems", videoId: "URUJD5NEXC8", thumbnail: "https://picsum.photos/seed/eco/800/600" },
  { id: 213, exam: "neet", subject: "Biology", title: "Cell Biology: Cell Cycle & Division", videoId: "URUJD5NEXC8", thumbnail: "https://picsum.photos/seed/cellcycle/800/600" },
  { id: 214, exam: "neet", subject: "Biology", title: "Biotechnology: Principles & Processes", videoId: "URUJD5NEXC8", thumbnail: "https://picsum.photos/seed/biotech/800/600" },
  { id: 219, exam: "neet", subject: "Biology", title: "Human Reproduction: Gametogenesis", videoId: "URUJD5NEXC8", thumbnail: "https://picsum.photos/seed/repro/800/600" },
  { id: 220, exam: "neet", subject: "Biology", title: "Molecular Basis of Inheritance: DNA", videoId: "URUJD5NEXC8", thumbnail: "https://picsum.photos/seed/dna/800/600" },
  { id: 221, exam: "neet", subject: "Biology", title: "Plant Kingdom: Classification", videoId: "URUJD5NEXC8", thumbnail: "https://picsum.photos/seed/plant/800/600" },
  { id: 222, exam: "neet", subject: "Biology", title: "Animal Kingdom: Phylum Characteristics", videoId: "URUJD5NEXC8", thumbnail: "https://picsum.photos/seed/animal/800/600" },
  
  // NEET Physics
  { id: 203, exam: "neet", subject: "Physics", title: "Optics: Ray Optics", videoId: "NYVMlmL0BPQ", thumbnail: "https://picsum.photos/seed/opt/800/600" },
  { id: 204, exam: "neet", subject: "Physics", title: "Modern Physics: Dual Nature", videoId: "NYVMlmL0BPQ", thumbnail: "https://picsum.photos/seed/mod/800/600" },
  { id: 209, exam: "neet", subject: "Physics", title: "Kinematics: Motion in 2D", videoId: "NYVMlmL0BPQ", thumbnail: "https://picsum.photos/seed/kin2d/800/600" },
  { id: 210, exam: "neet", subject: "Physics", title: "Waves: Sound Waves", videoId: "NYVMlmL0BPQ", thumbnail: "https://picsum.photos/seed/sound/800/600" },
  { id: 215, exam: "neet", subject: "Physics", title: "Electrostatics: Electric Charges", videoId: "NYVMlmL0BPQ", thumbnail: "https://picsum.photos/seed/charge/800/600" },
  { id: 216, exam: "neet", subject: "Physics", title: "Current Electricity: Ohm's Law", videoId: "NYVMlmL0BPQ", thumbnail: "https://picsum.photos/seed/ohm/800/600" },
  
  // NEET Chemistry
  { id: 205, exam: "neet", subject: "Chemistry", title: "Physical: Chemical Kinetics", videoId: "7-v_f6J_U2A", thumbnail: "https://picsum.photos/seed/kin/800/600" },
  { id: 206, exam: "neet", subject: "Chemistry", title: "Organic: Biomolecules", videoId: "7-v_f6J_U2A", thumbnail: "https://picsum.photos/seed/bio/800/600" },
  { id: 211, exam: "neet", subject: "Chemistry", title: "Inorganic: Coordination Compounds", videoId: "7-v_f6J_U2A", thumbnail: "https://picsum.photos/seed/coord/800/600" },
  { id: 212, exam: "neet", subject: "Chemistry", title: "Environmental Chemistry", videoId: "7-v_f6J_U2A", thumbnail: "https://picsum.photos/seed/env/800/600" },
  { id: 217, exam: "neet", subject: "Chemistry", title: "Hydrocarbons: Alkanes & Alkenes", videoId: "7-v_f6J_U2A", thumbnail: "https://picsum.photos/seed/hydro/800/600" },
  { id: 218, exam: "neet", subject: "Chemistry", title: "Polymers: Classification", videoId: "7-v_f6J_U2A", thumbnail: "https://picsum.photos/seed/poly/800/600" },
];

const MOCK_TESTS = [
  { id: 1, exam: "JEE", title: "Full Syllabus Mock Test 1", questions: 90, time: "180 min", difficulty: "Hard" },
  { id: 2, exam: "NEET", title: "Biology Focused Mock Test", questions: 100, time: "60 min", difficulty: "Medium" },
  { id: 3, exam: "JEE", title: "Physics: Mechanics Special", questions: 30, time: "60 min", difficulty: "Hard" },
  { id: 4, exam: "NEET", title: "Chemistry: Organic Chemistry", questions: 50, time: "90 min", difficulty: "Medium" },
  { id: 5, exam: "JEE", title: "Maths: Calculus Intensive", questions: 40, time: "120 min", difficulty: "Hard" },
  { id: 6, exam: "NEET", title: "Full Syllabus Mock Test 2", questions: 200, time: "200 min", difficulty: "Hard" },
  { id: 7, exam: "JEE", title: "Chemistry: Inorganic Special", questions: 30, time: "45 min", difficulty: "Medium" },
  { id: 8, exam: "NEET", title: "Physics: Modern Physics", questions: 45, time: "60 min", difficulty: "Hard" },
  { id: 9, exam: "JEE", title: "JEE Advanced Pattern Test", questions: 54, time: "180 min", difficulty: "Extreme" },
  { id: 10, exam: "NEET", title: "NEET 2024 Predicted Paper", questions: 200, time: "200 min", difficulty: "Hard" },
  { id: 11, exam: "JEE", title: "Maths: Coordinate Geometry", questions: 25, time: "60 min", difficulty: "Medium" },
  { id: 12, exam: "NEET", title: "Biology: Human Physiology", questions: 90, time: "45 min", difficulty: "Easy" },
];

const PREVIOUS_PAPERS = [
  { id: 1, exam: "JEE", year: "2023", title: "JEE Main 2023 Session 1", downloadUrl: "#" },
  { id: 2, exam: "JEE", year: "2022", title: "JEE Main 2022 Session 2", downloadUrl: "#" },
  { id: 3, exam: "NEET", year: "2023", title: "NEET UG 2023 Question Paper", downloadUrl: "#" },
  { id: 4, exam: "NEET", year: "2021", title: "NEET UG 2021 Question Paper", downloadUrl: "#" },
  { id: 5, exam: "JEE", year: "2021", title: "JEE Main 2021 Question Paper", downloadUrl: "#" },
  { id: 6, exam: "NEET", year: "2020", title: "NEET UG 2020 Question Paper", downloadUrl: "#" },
  { id: 7, exam: "JEE", year: "2020", title: "JEE Main 2020 Question Paper", downloadUrl: "#" },
  { id: 8, exam: "NEET", year: "2019", title: "NEET UG 2019 Question Paper", downloadUrl: "#" },
  { id: 9, exam: "JEE", year: "2019", title: "JEE Main 2019 Question Paper", downloadUrl: "#" },
  { id: 10, exam: "NEET", year: "2018", title: "NEET UG 2018 Question Paper", downloadUrl: "#" },
];

const NOTIFICATIONS = [
  { id: 1, title: "JEE Main 2024 Registration", date: "2 days ago", type: "Alert" },
  { id: 2, title: "NEET UG Syllabus Update", date: "1 week ago", type: "Update" },
  { id: 3, title: "Mock Test 5 Results Out", date: "3 hours ago", type: "Result" },
];

export default function ExamPrep() {
  const [activeTab, setActiveTab] = useState<"exams" | "tests" | "papers" | "notifications">("exams");
  const [selectedExam, setSelectedExam] = useState<any>(null);
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<any>(null);
  const [activeTest, setActiveTest] = useState<any>(null);
  const [testStep, setTestStep] = useState(0);
  const [score, setScore] = useState<number>(0);

  const JEE_QUESTIONS = [
    { q: "The dimension of Planck's constant is same as that of:", a: ["Energy", "Linear Momentum", "Angular Momentum", "Power"], correct: 2 },
    { q: "Which of the following has the highest boiling point?", a: ["He", "Ne", "Ar", "Kr"], correct: 3 },
    { q: "The value of integral of sin(x) from 0 to pi is:", a: ["0", "1", "2", "-2"], correct: 2 },
  ];

  const NEET_QUESTIONS = [
    { q: "Which of the following is a structural and functional unit of kidney?", a: ["Neuron", "Nephron", "Alveoli", "Hepatocyte"], correct: 1 },
    { q: "The power house of the cell is:", a: ["Ribosome", "Nucleus", "Mitochondria", "Golgi Body"], correct: 2 },
    { q: "Universal donor blood group is:", a: ["A+", "B+", "AB+", "O-"], correct: 3 },
  ];

  const currentQuestions = activeTest?.exam === "JEE" ? JEE_QUESTIONS : NEET_QUESTIONS;

  const handleAnswer = (index: number) => {
    if (index === currentQuestions[testStep].correct) {
      setScore(prev => prev + 1);
    }
    if (testStep < currentQuestions.length - 1) {
      setTestStep(prev => prev + 1);
    } else {
      setTestStep(-1); // Finished
    }
  };

  const [downloadingPaper, setDownloadingPaper] = useState<number | null>(null);

  const [showDownloadSuccess, setShowDownloadSuccess] = useState(false);

  const handleDownload = (id: number) => {
    setDownloadingPaper(id);
    setTimeout(() => {
      setDownloadingPaper(null);
      setShowDownloadSuccess(true);
      setTimeout(() => setShowDownloadSuccess(false), 3000);
    }, 2000);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-20">
      {/* Test Runner Overlay */}
      <AnimatePresence>
        {activeTest && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-white flex flex-col"
          >
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <div className="flex items-center gap-4">
                <button onClick={() => setActiveTest(null)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <ArrowRight className="h-5 w-5 rotate-180" />
                </button>
                <h2 className="text-xl font-bold">{activeTest.title}</h2>
              </div>
              <div className="flex items-center gap-2 text-orange-500 font-bold">
                <Clock className="h-5 w-5" />
                <span>{activeTest.time}</span>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 max-w-3xl mx-auto w-full">
              {testStep === -1 ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-20 space-y-8"
                >
                  <div className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="h-12 w-12" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-3xl font-bold">Test Completed!</h3>
                    <p className="text-gray-500 text-lg">You scored {score} out of {currentQuestions.length}</p>
                  </div>
                  <button
                    onClick={() => {
                      setActiveTest(null);
                      setTestStep(0);
                      setScore(0);
                    }}
                    className="px-8 py-3 bg-black text-white rounded-2xl font-bold hover:bg-gray-800 transition-all"
                  >
                    Back to Exam Hub
                  </button>
                </motion.div>
              ) : (
                <div className="space-y-12">
                  <div className="space-y-4">
                    <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Question {testStep + 1} of {currentQuestions.length}</p>
                    <h3 className="text-2xl font-bold text-gray-900">{currentQuestions[testStep].q}</h3>
                  </div>
                  <div className="grid grid-cols-1 gap-4">
                    {currentQuestions[testStep].a.map((option, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleAnswer(idx)}
                        className="w-full p-6 bg-gray-50 hover:bg-orange-50 hover:border-orange-200 border border-transparent rounded-2xl text-left font-bold transition-all group flex items-center justify-between"
                      >
                        <span>{option}</span>
                        <ArrowRight className="h-5 w-5 text-gray-300 group-hover:text-orange-500 transition-colors" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Exam Learning Overlay */}
      <AnimatePresence>
        {selectedExam && (
          <motion.div
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            className="fixed inset-0 z-[60] bg-white flex flex-col"
          >
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <div className="flex items-center gap-4">
                <button onClick={() => { setSelectedExam(null); setSelectedSubject(null); setSelectedLesson(null); }} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <ArrowRight className="h-5 w-5 rotate-180" />
                </button>
                <h2 className="text-xl font-bold">{selectedExam.name} Learning</h2>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {!selectedSubject ? (
                <div className="max-w-4xl mx-auto space-y-8">
                  <h3 className="text-2xl font-bold text-center">Select Subject</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {selectedExam.subjects.map((sub: string) => (
                      <button
                        key={sub}
                        onClick={() => setSelectedSubject(sub)}
                        className="p-8 bg-gray-50 rounded-[2rem] border border-transparent hover:border-orange-200 hover:bg-orange-50 transition-all text-center space-y-4 group"
                      >
                        <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto shadow-sm group-hover:shadow-md transition-all">
                          <BookOpen className="h-8 w-8 text-orange-500" />
                        </div>
                        <p className="text-xl font-bold">{sub}</p>
                      </button>
                    ))}
                  </div>
                </div>
              ) : !selectedLesson ? (
                <div className="max-w-4xl mx-auto space-y-8">
                  <div className="flex items-center gap-4">
                    <button onClick={() => setSelectedSubject(null)} className="p-2 hover:bg-gray-100 rounded-full">
                      <ArrowRight className="h-4 w-4 rotate-180" />
                    </button>
                    <h3 className="text-2xl font-bold">{selectedSubject} Lessons</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {EXAM_LESSONS.filter(l => l.exam === selectedExam.id && l.subject === selectedSubject).map(lesson => (
                      <button
                        key={lesson.id}
                        onClick={() => setSelectedLesson(lesson)}
                        className="group text-left space-y-4"
                      >
                        <div className="aspect-video bg-gray-100 rounded-[2rem] overflow-hidden relative">
                          <img src={lesson.thumbnail} alt={lesson.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                            <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center shadow-xl">
                              <GraduationCap className="h-6 w-6 text-orange-500" />
                            </div>
                          </div>
                        </div>
                        <h4 className="font-bold text-gray-900 group-hover:text-orange-500 transition-colors">{lesson.title}</h4>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="max-w-4xl mx-auto space-y-8">
                  <button onClick={() => setSelectedLesson(null)} className="flex items-center text-gray-500 hover:text-black transition-colors">
                    <ArrowRight className="h-4 w-4 mr-2 rotate-180" /> Back to {selectedSubject}
                  </button>
                  <div className="aspect-video bg-black rounded-[2rem] overflow-hidden shadow-2xl">
                    <YouTube
                      videoId={selectedLesson.videoId}
                      className="w-full h-full"
                      opts={{ width: '100%', height: '100%', playerVars: { autoplay: 1 } }}
                    />
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-3xl font-bold">{selectedLesson.title}</h3>
                    <p className="text-gray-500 leading-relaxed">
                      Comprehensive video lesson covering {selectedLesson.title} for {selectedExam.name} preparation.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success Toast */}
      <AnimatePresence>
        {showDownloadSuccess && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 px-6 py-3 bg-green-500 text-white rounded-full font-bold shadow-xl flex items-center gap-2"
          >
            <CheckCircle2 className="h-4 w-4" />
            Paper Downloaded Successfully!
          </motion.div>
        )}
      </AnimatePresence>

      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">Exam Preparation</h1>
        <p className="text-gray-500 max-w-xl mx-auto">Master JEE & NEET with our comprehensive study material, mock tests, and past papers.</p>
      </div>

      {/* Tabs */}
      <div className="flex justify-center">
        <div className="bg-white p-1 rounded-2xl border border-gray-100 flex gap-1 shadow-sm">
          {[
            { id: "exams", label: "Exams", icon: GraduationCap },
            { id: "tests", label: "Mock Tests", icon: Trophy },
            { id: "papers", label: "Past Papers", icon: FileText },
            { id: "notifications", label: "Notifications", icon: Bell },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
                activeTab === tab.id ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20" : "text-gray-400 hover:text-gray-600"
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === "exams" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {EXAMS.map((exam) => (
                <div key={exam.id} className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm space-y-6 hover:shadow-xl transition-all group">
                  <div className={`w-16 h-16 ${exam.color} rounded-2xl flex items-center justify-center text-white shadow-lg`}>
                    <GraduationCap className="h-8 w-8" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold">{exam.name}</h3>
                    <p className="text-gray-500 leading-relaxed">{exam.description}</p>
                    {exam.subjects && (
                      <div className="pt-2">
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Prep Subjects</p>
                        <div className="flex flex-wrap gap-2">
                          {exam.subjects.map((sub: string) => (
                            <span key={sub} className="px-2 py-1 bg-gray-50 text-gray-500 text-[10px] font-bold rounded border border-gray-100 italic">
                              {sub}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="pt-4 flex flex-wrap gap-3">
                    <button 
                      onClick={() => setSelectedExam(exam)}
                      className="px-6 py-2 bg-black text-white rounded-xl text-sm font-bold hover:bg-gray-800 transition-all"
                    >
                      Start Learning
                    </button>
                    <button onClick={() => setActiveTab("tests")} className="px-6 py-2 bg-gray-50 text-gray-600 rounded-xl text-sm font-bold hover:bg-gray-100 transition-all">Take Mock Test</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "tests" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {MOCK_TESTS.map((test) => (
                <div key={test.id} className="bg-white rounded-[2rem] p-6 border border-gray-100 shadow-sm space-y-6 hover:shadow-md transition-all">
                  <div className="flex justify-between items-start">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${test.exam === "JEE" ? "bg-blue-50 text-blue-500" : "bg-green-50 text-green-500"}`}>
                      {test.exam}
                    </span>
                    <span className="text-xs text-gray-400 font-bold">{test.difficulty}</span>
                  </div>
                  <h3 className="font-bold text-gray-900">{test.title}</h3>
                  <div className="flex items-center gap-4 text-xs text-gray-400">
                    <div className="flex items-center gap-1"><FileText className="h-3 w-3" /> {test.questions} Qs</div>
                    <div className="flex items-center gap-1"><Clock className="h-3 w-3" /> {test.time}</div>
                  </div>
                  <button 
                    onClick={() => setActiveTest(test)}
                    className="w-full py-3 bg-orange-500 text-white rounded-xl font-bold hover:bg-orange-600 transition-all shadow-lg shadow-orange-500/20"
                  >
                    Start Test
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === "papers" && (
            <div className="bg-white rounded-[2.5rem] border border-gray-100 overflow-hidden shadow-sm">
              <div className="p-6 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
                <h3 className="font-bold text-gray-900">Previous 5 Years Question Papers</h3>
                <div className="flex gap-2">
                  <button className="p-2 bg-white rounded-lg border border-gray-200 text-gray-400 hover:text-orange-500 transition-colors"><Filter className="h-4 w-4" /></button>
                  <button className="p-2 bg-white rounded-lg border border-gray-200 text-gray-400 hover:text-orange-500 transition-colors"><Search className="h-4 w-4" /></button>
                </div>
              </div>
              <div className="divide-y divide-gray-100">
                {PREVIOUS_PAPERS.map((paper) => (
                  <div key={paper.id} className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors group">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${paper.exam === "JEE" ? "bg-blue-50 text-blue-500" : "bg-green-50 text-green-500"}`}>
                        <FileText className="h-6 w-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 group-hover:text-orange-500 transition-colors">{paper.title}</h4>
                        <p className="text-xs text-gray-400">Year: {paper.year} • PDF Format</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => handleDownload(paper.id)}
                      disabled={downloadingPaper === paper.id}
                      className={`px-4 py-2 rounded-lg text-xs font-bold transition-all min-w-[100px] ${
                        downloadingPaper === paper.id
                          ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                          : "bg-gray-100 text-gray-600 hover:bg-black hover:text-white"
                      }`}
                    >
                      {downloadingPaper === paper.id ? "Downloading..." : "Download"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "notifications" && (
            <div className="max-w-2xl mx-auto space-y-4">
              {NOTIFICATIONS.map((notif) => (
                <div key={notif.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-start gap-4 hover:shadow-md transition-all">
                  <div className="w-10 h-10 bg-orange-50 text-orange-500 rounded-xl flex items-center justify-center shrink-0">
                    <Bell className="h-5 w-5" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-orange-500">{notif.type}</span>
                      <span className="text-xs text-gray-400">{notif.date}</span>
                    </div>
                    <h4 className="font-bold text-gray-900">{notif.title}</h4>
                    <p className="text-sm text-gray-500">Important update regarding {notif.title}. Please check the official website for details.</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
