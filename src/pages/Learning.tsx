import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap, BookOpen, Play, Search, Filter, ArrowLeft, X, CheckCircle2 } from "lucide-react";
import YouTube from "react-youtube";

const LESSONS_DATA = [
  // LKG & UKG
  { id: 1, title: "ABC Song for Kids", subject: "English", grade: "LKG", videoId: "_UR-l3QI2nE", thumbnail: "https://picsum.photos/seed/abc/800/600" },
  { id: 2, title: "Numbers 1-10", subject: "Maths", grade: "LKG", videoId: "V_u85z6H0S8", thumbnail: "https://picsum.photos/seed/num/800/600" },
  { id: 3, title: "Phonics Sounds", subject: "English", grade: "UKG", videoId: "BELlZKpi1Zs", thumbnail: "https://picsum.photos/seed/phonics/800/600" },
  { id: 4, title: "Addition for Kids", subject: "Maths", grade: "UKG", videoId: "uRoJ5E-x97I", thumbnail: "https://picsum.photos/seed/add/800/600" },
  { id: 26, title: "Colors and Shapes", subject: "Science", grade: "LKG", videoId: "fP0G2Zp0S-M", thumbnail: "https://picsum.photos/seed/colors/800/600" },
  { id: 34, title: "Kannada Alphabets (Varnamale)", subject: "Kannada", grade: "LKG", videoId: "jgQuXn0zSjg", thumbnail: "https://picsum.photos/seed/kan1/800/600" },
  { id: 54, title: "Nursery Rhymes: Twinkle Twinkle", subject: "English", grade: "LKG", videoId: "yCjJyiqpAuU", thumbnail: "https://picsum.photos/seed/rhyme1/800/600" },
  { id: 55, title: "Fruit Names for Kids", subject: "Science", grade: "UKG", videoId: "fP0G2Zp0S-M", thumbnail: "https://picsum.photos/seed/fruits/800/600" },

  // 1st - 5th Std
  { id: 5, title: "English: The Alphabet Story", subject: "English", grade: "1st Std", videoId: "75p-N9YKqNo", thumbnail: "https://picsum.photos/seed/1steng/800/600" },
  { id: 35, title: "Kannada: Sarala Padagalu", subject: "Kannada", grade: "1st Std", videoId: "jgQuXn0zSjg", thumbnail: "https://picsum.photos/seed/kan2/800/600" },
  { id: 56, title: "Maths: Addition & Subtraction", subject: "Maths", grade: "1st Std", videoId: "uRoJ5E-x97I", thumbnail: "https://picsum.photos/seed/math1/800/600" },
  { id: 6, title: "Maths: Basic Shapes", subject: "Maths", grade: "2nd Std", videoId: "OEbRDtCAFdU", thumbnail: "https://picsum.photos/seed/2ndmath/800/600" },
  { id: 36, title: "Science: Living and Non-living", subject: "Science", grade: "2nd Std", videoId: "X6TLFZUC9gI", thumbnail: "https://picsum.photos/seed/sci2/800/600" },
  { id: 57, title: "English: Simple Sentences", subject: "English", grade: "2nd Std", videoId: "75p-N9YKqNo", thumbnail: "https://picsum.photos/seed/eng2/800/600" },
  { id: 7, title: "Science: Parts of a Plant", subject: "Science", grade: "3rd Std", videoId: "X6TLFZUC9gI", thumbnail: "https://picsum.photos/seed/3rdsci/800/600" },
  { id: 27, title: "English: Nouns and Verbs", subject: "English", grade: "3rd Std", videoId: "W1_irU4S_8_v", thumbnail: "https://picsum.photos/seed/nouns/800/600" },
  { id: 58, title: "Maths: Introduction to Time", subject: "Maths", grade: "3rd Std", videoId: "OEbRDtCAFdU", thumbnail: "https://picsum.photos/seed/time/800/600" },
  { id: 8, title: "Social: Our Environment", subject: "Geography", grade: "4th Std", videoId: "gEk6JLJNg0U", thumbnail: "https://picsum.photos/seed/4thgeo/800/600" },
  { id: 28, title: "Maths: Multiplication Tables", subject: "Maths", grade: "4th Std", videoId: "e7rYbk9PNuM", thumbnail: "https://picsum.photos/seed/tables/800/600" },
  { id: 59, title: "Science: States of Matter", subject: "Science", grade: "4th Std", videoId: "X6TLFZUC9gI", thumbnail: "https://picsum.photos/seed/matter4/800/600" },
  { id: 9, title: "Maths: Fractions Basics", subject: "Maths", grade: "5th Std", videoId: "n0FZhQ_GkKw", thumbnail: "https://picsum.photos/seed/5thmath/800/600" },
  { id: 37, title: "Science: Human Body Systems", subject: "Science", grade: "5th Std", videoId: "gEUu-A2Vn0M", thumbnail: "https://picsum.photos/seed/sci5/800/600" },
  { id: 60, title: "History: Early Humans", subject: "History", grade: "5th Std", videoId: "lTTvKwCylFY", thumbnail: "https://picsum.photos/seed/hist5/800/600" },

  // 6th - 9th Std
  { id: 10, title: "Science: Components of Food", subject: "Science", grade: "6th Std", videoId: "YVgn05oV6zQ", thumbnail: "https://picsum.photos/seed/6thsci/800/600" },
  { id: 29, title: "Geography: Our Earth", subject: "Geography", grade: "6th Std", videoId: "gEk6JLJNg0U", thumbnail: "https://picsum.photos/seed/earth/800/600" },
  { id: 44, title: "Maths: Knowing Our Numbers", subject: "Maths", grade: "6th Std", videoId: "F21S9Wpi0y8", thumbnail: "https://picsum.photos/seed/math6/800/600" },
  { id: 61, title: "History: The First Cities", subject: "History", grade: "6th Std", videoId: "lTTvKwCylFY", thumbnail: "https://picsum.photos/seed/hist6/800/600" },
  { id: 80, title: "Social Science: What, Where, How and When?", subject: "History", grade: "6th Std", videoId: "7-v_f6J_U2A", thumbnail: "https://picsum.photos/seed/6soc/800/600" },
  { id: 81, title: "English: Who Did Patrick's Homework?", subject: "English", grade: "6th Std", videoId: "URUJD5NEXC8", thumbnail: "https://picsum.photos/seed/6eng/800/600" },
  
  { id: 11, title: "Maths: Integers", subject: "Maths", grade: "7th Std", videoId: "F21S9Wpi0y8", thumbnail: "https://picsum.photos/seed/7thmath/800/600" },
  { id: 38, title: "History: Medieval India", subject: "History", grade: "7th Std", videoId: "lTTvKwCylFY", thumbnail: "https://picsum.photos/seed/hist7/800/600" },
  { id: 45, title: "Science: Nutrition in Plants", subject: "Science", grade: "7th Std", videoId: "YVgn05oV6zQ", thumbnail: "https://picsum.photos/seed/sci7/800/600" },
  { id: 62, title: "Geography: Environment", subject: "Geography", grade: "7th Std", videoId: "gEk6JLJNg0U", thumbnail: "https://picsum.photos/seed/geo7/800/600" },
  { id: 82, title: "Social Science: Tracing Changes Through a Thousand Years", subject: "History", grade: "7th Std", videoId: "7-v_f6J_U2A", thumbnail: "https://picsum.photos/seed/7soc/800/600" },
  { id: 83, title: "English: Three Questions", subject: "English", grade: "7th Std", videoId: "URUJD5NEXC8", thumbnail: "https://picsum.photos/seed/7eng/800/600" },

  { id: 12, title: "Science: Cell Structure", subject: "Science", grade: "8th Std", videoId: "URUJD5NEXC8", thumbnail: "https://picsum.photos/seed/8thsci/800/600" },
  { id: 30, title: "English: Active and Passive Voice", subject: "English", grade: "8th Std", videoId: "W1_irU4S_8_v", thumbnail: "https://picsum.photos/seed/voice/800/600" },
  { id: 46, title: "Maths: Rational Numbers", subject: "Maths", grade: "8th Std", videoId: "F21S9Wpi0y8", thumbnail: "https://picsum.photos/seed/math8/800/600" },
  { id: 63, title: "History: How, When and Where", subject: "History", grade: "8th Std", videoId: "lTTvKwCylFY", thumbnail: "https://picsum.photos/seed/hist8/800/600" },
  { id: 84, title: "Social Science: From Trade to Territory", subject: "History", grade: "8th Std", videoId: "7-v_f6J_U2A", thumbnail: "https://picsum.photos/seed/8soc/800/600" },
  { id: 85, title: "English: The Best Christmas Present in the World", subject: "English", grade: "8th Std", videoId: "URUJD5NEXC8", thumbnail: "https://picsum.photos/seed/8eng/800/600" },

  { id: 13, title: "History: The French Revolution", subject: "History", grade: "9th Std", videoId: "lTTvKwCylFY", thumbnail: "https://picsum.photos/seed/9thhist/800/600" },
  { id: 39, title: "Maths: Number Systems", subject: "Maths", grade: "9th Std", videoId: "F21S9Wpi0y8", thumbnail: "https://picsum.photos/seed/math9/800/600" },
  { id: 47, title: "Science: Matter in Our Surroundings", subject: "Science", grade: "9th Std", videoId: "YVgn05oV6zQ", thumbnail: "https://picsum.photos/seed/sci9/800/600" },
  { id: 64, title: "Geography: India - Size and Location", subject: "Geography", grade: "9th Std", videoId: "gEk6JLJNg0U", thumbnail: "https://picsum.photos/seed/geo9/800/600" },
  { id: 86, title: "Social Science: Socialism in Europe", subject: "History", grade: "9th Std", videoId: "7-v_f6J_U2A", thumbnail: "https://picsum.photos/seed/9soc/800/600" },
  { id: 87, title: "English: The Fun They Had", subject: "English", grade: "9th Std", videoId: "URUJD5NEXC8", thumbnail: "https://picsum.photos/seed/9eng/800/600" },

  { id: 71, title: "Maths: Linear Equations in One Variable", subject: "Maths", grade: "8th Std", videoId: "F21S9Wpi0y8", thumbnail: "https://picsum.photos/seed/math8linear/800/600" },
  { id: 72, title: "Science: Microorganisms - Friend and Foe", subject: "Science", grade: "8th Std", videoId: "YVgn05oV6zQ", thumbnail: "https://picsum.photos/seed/sci8micro/800/600" },
  { id: 73, title: "History: From Trade to Territory", subject: "History", grade: "8th Std", videoId: "lTTvKwCylFY", thumbnail: "https://picsum.photos/seed/hist8trade/800/600" },
  { id: 74, title: "Maths: Data Handling", subject: "Maths", grade: "7th Std", videoId: "F21S9Wpi0y8", thumbnail: "https://picsum.photos/seed/math7data/800/600" },
  { id: 75, title: "Science: Heat", subject: "Science", grade: "7th Std", videoId: "YVgn05oV6zQ", thumbnail: "https://picsum.photos/seed/sci7heat/800/600" },
  { id: 76, title: "Geography: Inside Our Earth", subject: "Geography", grade: "7th Std", videoId: "gEk6JLJNg0U", thumbnail: "https://picsum.photos/seed/geo7inside/800/600" },
  { id: 77, title: "Maths: Ratio and Proportion", subject: "Maths", grade: "6th Std", videoId: "F21S9Wpi0y8", thumbnail: "https://picsum.photos/seed/math6ratio/800/600" },
  { id: 78, title: "Science: Light, Shadows and Reflections", subject: "Science", grade: "6th Std", videoId: "YVgn05oV6zQ", thumbnail: "https://picsum.photos/seed/sci6light/800/600" },
  { id: 79, title: "History: What Books and Burials Tell Us", subject: "History", grade: "6th Std", videoId: "lTTvKwCylFY", thumbnail: "https://picsum.photos/seed/hist6books/800/600" },

  // 10th Std / SSLC
  { id: 14, title: "English: A Letter to God", subject: "English", grade: "10th Std / SSLC", videoId: "hS3_v0G8B9M", thumbnail: "https://picsum.photos/seed/10theng/800/600" },
  { id: 15, title: "Maths: Quadratic Equations", subject: "Maths", grade: "10th Std / SSLC", videoId: "Z6X8x6zXvY0", thumbnail: "https://picsum.photos/seed/10thmath/800/600" },
  { id: 16, title: "Science: Chemical Reactions", subject: "Science", grade: "10th Std / SSLC", videoId: "YVgn05oV6zQ", thumbnail: "https://picsum.photos/seed/10thsci/800/600" },
  { id: 17, title: "History: Nationalism in India", subject: "History", grade: "10th Std / SSLC", videoId: "lTTvKwCylFY", thumbnail: "https://picsum.photos/seed/10thhist/800/600" },
  { id: 31, title: "Maths: Trigonometry Introduction", subject: "Maths", grade: "10th Std / SSLC", videoId: "F21S9Wpi0y8", thumbnail: "https://picsum.photos/seed/10thtrig/800/600" },
  { id: 40, title: "Kannada: Halegannada Sahitya", subject: "Kannada", grade: "10th Std / SSLC", videoId: "jgQuXn0zSjg", thumbnail: "https://picsum.photos/seed/kan10/800/600" },
  { id: 48, title: "Science: Life Processes", subject: "Science", grade: "10th Std / SSLC", videoId: "URUJD5NEXC8", thumbnail: "https://picsum.photos/seed/sci10/800/600" },
  { id: 49, title: "Geography: Resources and Development", subject: "Geography", grade: "10th Std / SSLC", videoId: "gEk6JLJNg0U", thumbnail: "https://picsum.photos/seed/geo10/800/600" },
  { id: 65, title: "Maths: Arithmetic Progressions", subject: "Maths", grade: "10th Std / SSLC", videoId: "Z6X8x6zXvY0", thumbnail: "https://picsum.photos/seed/math10ap/800/600" },
  { id: 66, title: "Science: Electricity", subject: "Science", grade: "10th Std / SSLC", videoId: "Uf76pTh_v8A", thumbnail: "https://picsum.photos/seed/sci10elec/800/600" },
  { id: 88, title: "Social Science: Democratic Politics", subject: "History", grade: "10th Std / SSLC", videoId: "7-v_f6J_U2A", thumbnail: "https://picsum.photos/seed/10soc/800/600" },
  { id: 89, title: "English: Nelson Mandela: Long Walk to Freedom", subject: "English", grade: "10th Std / SSLC", videoId: "URUJD5NEXC8", thumbnail: "https://picsum.photos/seed/10eng2/800/600" },


  // PUC 1st Year
  { id: 18, title: "Physics: Units and Measurements", subject: "Physics", grade: "PUC 1st Year", videoId: "NYVMlmL0BPQ", thumbnail: "https://picsum.photos/seed/puc1phy/800/600" },
  { id: 19, title: "Chemistry: Some Basic Concepts", subject: "Chemistry", grade: "PUC 1st Year", videoId: "7-v_f6J_U2A", thumbnail: "https://picsum.photos/seed/puc1chem/800/600" },
  { id: 20, title: "Maths: Sets and Functions", subject: "Maths", grade: "PUC 1st Year", videoId: "F21S9Wpi0y8", thumbnail: "https://picsum.photos/seed/puc1math/800/600" },
  { id: 21, title: "Biology: The Living World", subject: "Biology", grade: "PUC 1st Year", videoId: "URUJD5NEXC8", thumbnail: "https://picsum.photos/seed/puc1bio/800/600" },
  { id: 32, title: "Physics: Motion in a Straight Line", subject: "Physics", grade: "PUC 1st Year", videoId: "NYVMlmL0BPQ", thumbnail: "https://picsum.photos/seed/puc1motion/800/600" },
  { id: 41, title: "Chemistry: Atomic Structure", subject: "Chemistry", grade: "PUC 1st Year", videoId: "7-v_f6J_U2A", thumbnail: "https://picsum.photos/seed/chem1/800/600" },
  { id: 50, title: "Maths: Relations and Functions", subject: "Maths", grade: "PUC 1st Year", videoId: "F21S9Wpi0y8", thumbnail: "https://picsum.photos/seed/mathpuc1/800/600" },
  { id: 51, title: "Biology: Biological Classification", subject: "Biology", grade: "PUC 1st Year", videoId: "URUJD5NEXC8", thumbnail: "https://picsum.photos/seed/biopuc1/800/600" },
  { id: 67, title: "Physics: Laws of Motion", subject: "Physics", grade: "PUC 1st Year", videoId: "NYVMlmL0BPQ", thumbnail: "https://picsum.photos/seed/puc1laws/800/600" },
  { id: 68, title: "Chemistry: Classification of Elements", subject: "Chemistry", grade: "PUC 1st Year", videoId: "7-v_f6J_U2A", thumbnail: "https://picsum.photos/seed/puc1periodic/800/600" },

  // PUC 2nd Year
  { id: 22, title: "Physics: Electrostatics", subject: "Physics", grade: "PUC 2nd Year", videoId: "NYVMlmL0BPQ", thumbnail: "https://picsum.photos/seed/puc2phy/800/600" },
  { id: 23, title: "Chemistry: Solid State", subject: "Chemistry", grade: "PUC 2nd Year", videoId: "7-v_f6J_U2A", thumbnail: "https://picsum.photos/seed/puc2chem/800/600" },
  { id: 24, title: "Maths: Calculus Basics", subject: "Maths", grade: "PUC 2nd Year", videoId: "F21S9Wpi0y8", thumbnail: "https://picsum.photos/seed/puc2math/800/600" },
  { id: 25, title: "Biology: Reproduction in Organisms", subject: "Biology", grade: "PUC 2nd Year", videoId: "URUJD5NEXC8", thumbnail: "https://picsum.photos/seed/puc2bio/800/600" },
  { id: 33, title: "Chemistry: Electrochemistry", subject: "Chemistry", grade: "PUC 2nd Year", videoId: "7-v_f6J_U2A", thumbnail: "https://picsum.photos/seed/puc2elec/800/600" },
  { id: 42, title: "Physics: Ray Optics", subject: "Physics", grade: "PUC 2nd Year", videoId: "NYVMlmL0BPQ", thumbnail: "https://picsum.photos/seed/phy2/800/600" },
  { id: 43, title: "Maths: Probability", subject: "Maths", grade: "PUC 2nd Year", videoId: "F21S9Wpi0y8", thumbnail: "https://picsum.photos/seed/math2/800/600" },
  { id: 52, title: "Biology: Genetics and Evolution", subject: "Biology", grade: "PUC 2nd Year", videoId: "URUJD5NEXC8", thumbnail: "https://picsum.photos/seed/biopuc2/800/600" },
  { id: 53, title: "Chemistry: Chemical Kinetics", subject: "Chemistry", grade: "PUC 2nd Year", videoId: "7-v_f6J_U2A", thumbnail: "https://picsum.photos/seed/chempuc2/800/600" },
  { id: 69, title: "Physics: Current Electricity", subject: "Physics", grade: "PUC 2nd Year", videoId: "NYVMlmL0BPQ", thumbnail: "https://picsum.photos/seed/puc2curr/800/600" },
  { id: 70, title: "Maths: Integrals", subject: "Maths", grade: "PUC 2nd Year", videoId: "F21S9Wpi0y8", thumbnail: "https://picsum.photos/seed/puc2int/800/600" },
];

export default function Learning() {
  const [selectedLesson, setSelectedLesson] = useState<any>(null);
  const [activeGrade, setActiveGrade] = useState("All");
  const [activeSubject, setActiveSubject] = useState("All");
  const [completedLessons, setCompletedLessons] = useState<number[]>(() => {
    const saved = localStorage.getItem("completedLessons");
    return saved ? JSON.parse(saved) : [];
  });

  const toggleComplete = (id: number) => {
    setCompletedLessons(prev => {
      const next = prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id];
      localStorage.setItem("completedLessons", JSON.stringify(next));
      localStorage.setItem("lessonsCompleted", next.length.toString());
      return next;
    });
  };

  const grades = ["All", "LKG", "UKG", "1st Std", "2nd Std", "3rd Std", "4th Std", "5th Std", "6th Std", "7th Std", "8th Std", "9th Std", "10th Std / SSLC", "PUC 1st Year", "PUC 2nd Year"];
  const subjects = ["All", "English", "Kannada", "Maths", "Physics", "Chemistry", "Biology", "Science", "History", "Geography"];

  const filteredLessons = LESSONS_DATA.filter(lesson => {
    const matchesGrade = activeGrade === "All" || lesson.grade === activeGrade;
    const matchesSubject = activeSubject === "All" || lesson.subject === activeSubject;
    return matchesGrade && matchesSubject;
  });

  if (selectedLesson) {
    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="max-w-4xl mx-auto space-y-8 pb-20"
      >
        <button
          onClick={() => setSelectedLesson(null)}
          className="flex items-center text-gray-500 hover:text-black transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to Lessons
        </button>

        <div className="aspect-video bg-black rounded-[2rem] overflow-hidden shadow-2xl">
          <YouTube
            videoId={selectedLesson.videoId}
            className="w-full h-full"
            opts={{
              width: '100%',
              height: '100%',
              playerVars: { autoplay: 1 },
            }}
          />
        </div>

        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <span className="px-3 py-1 bg-orange-500 text-white text-xs font-bold rounded-full uppercase tracking-wider">
              {selectedLesson.subject}
            </span>
            <span className="text-gray-400 text-sm">{selectedLesson.grade}</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">{selectedLesson.title}</h1>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pt-4">
            <p className="text-gray-500 leading-relaxed max-w-2xl">
              In this lesson, we will cover the fundamental concepts of {selectedLesson.title}. This video is designed for {selectedLesson.grade} students to understand the subject in a lightweight and engaging way.
            </p>
            <button 
              onClick={() => toggleComplete(selectedLesson.id)}
              className={`px-8 py-3 rounded-2xl font-bold transition-all flex items-center gap-2 shrink-0 ${
                completedLessons.includes(selectedLesson.id)
                  ? "bg-green-500 text-white shadow-lg shadow-green-500/20"
                  : "bg-black text-white hover:bg-gray-800"
              }`}
            >
              {completedLessons.includes(selectedLesson.id) ? (
                <><CheckCircle2 className="h-5 w-5" /> Completed</>
              ) : (
                "Mark as Completed"
              )}
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="space-y-10 pb-20">
      <div className="space-y-4 text-center">
        <h1 className="text-4xl font-bold tracking-tight">Learning Hub</h1>
        <p className="text-gray-500 max-w-xl mx-auto">LKG to SSLC subject-wise lessons converted into engaging videos.</p>
      </div>

      {/* Filters */}
      <div className="space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest px-2">Select Grade</p>
          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            {grades.map(grade => (
              <button
                key={grade}
                onClick={() => setActiveGrade(grade)}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap ${
                  activeGrade === grade ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20" : "bg-white text-gray-400 border border-gray-100"
                }`}
              >
                {grade}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest px-2">Select Subject</p>
          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            {subjects.map(subject => (
              <button
                key={subject}
                onClick={() => setActiveSubject(subject)}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap ${
                  activeSubject === subject ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20" : "bg-white text-gray-400 border border-gray-100"
                }`}
              >
                {subject}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Lessons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredLessons.length > 0 ? (
            filteredLessons.map((lesson, idx) => (
              <motion.div
                key={lesson.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: idx * 0.1 }}
                onClick={() => setSelectedLesson(lesson)}
                className="group bg-white rounded-[2rem] border border-gray-100 overflow-hidden hover:shadow-2xl hover:shadow-orange-200/20 transition-all cursor-pointer"
              >
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={lesson.thumbnail}
                    alt={lesson.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play className="h-6 w-6 text-white fill-white" />
                    </div>
                  </div>
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-orange-500">
                      {lesson.subject}
                    </span>
                    <span className="text-[10px] text-gray-400 font-bold">{lesson.grade}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-orange-500 transition-colors">
                    {lesson.title}
                  </h3>
                  <div className="pt-2 flex items-center text-sm font-bold text-gray-400">
                    Watch Lesson <ArrowLeft className="ml-2 h-4 w-4 rotate-180" />
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="col-span-full text-center py-20 text-gray-400">
              No lessons found for this combination.
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
