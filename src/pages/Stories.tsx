import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Search, Filter, Heart, Share2, ArrowLeft, Star, GraduationCap, Briefcase, CheckCircle2 } from "lucide-react";

const SAMPLE_STORIES = [
  {
    id: 1,
    title: "The Little Gardener's Dream",
    category: "Kids Story",
    ageGroup: "5-8 years",
    excerpt: "A story about a young girl who transformed a dusty backyard into a vibrant community garden.",
    content: "Once upon a time in a small town, there was a girl named Maya...",
    image: "https://picsum.photos/seed/garden/800/600"
  },
  {
    id: 2,
    title: "The Brave Firefighter's Day",
    category: "Kids Story",
    ageGroup: "6-10 years",
    excerpt: "Follow the real-life adventure of Arjun, a firefighter who saved a kitten from a tall tree.",
    content: "The alarm rang loud and clear at the station...",
    image: "https://picsum.photos/seed/fire/800/600"
  },
  {
    id: 3,
    title: "Honesty is the Best Policy",
    category: "Learning Story",
    ageGroup: "4-7 years",
    excerpt: "How young Sam learned that telling the truth is always better, even when it's hard.",
    content: "Sam was playing with his ball inside the house...",
    image: "https://picsum.photos/seed/truth/800/600"
  },
  {
    id: 4,
    title: "The Scientist in the Making",
    category: "Learning Story",
    ageGroup: "8-12 years",
    excerpt: "The true story of a boy who built his own telescope from scrap materials.",
    content: "Rahul loved looking at the stars every night...",
    image: "https://picsum.photos/seed/stars/800/600"
  },
  {
    id: 5,
    title: "The First Job Interview",
    category: "Career Story",
    ageGroup: "18+ years",
    excerpt: "An inspiring story of how a young graduate overcame anxiety to land their dream job.",
    content: "The morning of the interview was filled with excitement and nerves...",
    image: "https://picsum.photos/seed/job/800/600"
  },
  {
    id: 6,
    title: "From Intern to CEO",
    category: "Career Story",
    ageGroup: "18+ years",
    excerpt: "The incredible journey of a person who started as an intern and worked their way to the top.",
    content: "It all started with a simple application for a summer internship...",
    image: "https://picsum.photos/seed/ceo/800/600"
  },
  {
    id: 7,
    title: "The Story of Dr. APJ Abdul Kalam",
    category: "Learning Story",
    ageGroup: "10-15 years",
    excerpt: "The inspiring true story of the Missile Man of India and his journey from a small village to the Presidency.",
    content: "Born in Rameswaram, Avul Pakir Jainulabdeen Abdul Kalam was a dreamer from the start...",
    image: "https://picsum.photos/seed/kalam/800/600"
  },
  {
    id: 8,
    title: "The Girl Who Silenced the World",
    category: "Kids Story",
    ageGroup: "8-14 years",
    excerpt: "The true story of Severn Suzuki's powerful speech at the UN Earth Summit.",
    content: "In 1992, a 12-year-old girl stood before world leaders to speak about the environment...",
    image: "https://picsum.photos/seed/speech/800/600"
  },
  {
    id: 9,
    title: "Overcoming the Odds: Mary Kom",
    category: "Career Story",
    ageGroup: "12+ years",
    excerpt: "How a girl from a small village in Manipur became a world-renowned boxing champion.",
    content: "Mary Kom's journey was not easy. She faced many challenges but never gave up on her passion...",
    image: "https://picsum.photos/seed/boxing/800/600"
  },
  {
    id: 10,
    title: "The Magic of Kindness",
    category: "Kids Story",
    ageGroup: "4-8 years",
    excerpt: "A heartwarming tale of how a small act of kindness changed an entire village.",
    content: "In a quiet village nestled between green hills, lived a boy named Leo...",
    image: "https://picsum.photos/seed/kind/800/600"
  },
  {
    id: 11,
    title: "Understanding Photosynthesis",
    category: "Learning Story",
    ageGroup: "10-14 years",
    excerpt: "Join Pip the Leaf as he explains how plants turn sunlight into food.",
    content: "Pip was a small, bright green leaf on a big oak tree...",
    image: "https://picsum.photos/seed/leaf/800/600"
  },
  {
    id: 12,
    title: "The Freelancer's Journey",
    category: "Career Story",
    ageGroup: "20+ years",
    excerpt: "How Sarah built a successful design business from her living room.",
    content: "Sarah always loved drawing. After college, she decided to take a leap of faith...",
    image: "https://picsum.photos/seed/free/800/600"
  }
];

export default function Stories() {
  const [selectedStory, setSelectedStory] = useState<any>(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [readStories, setReadStories] = useState<number[]>(() => {
    const saved = localStorage.getItem("readStories");
    return saved ? JSON.parse(saved) : [];
  });

  const toggleRead = (id: number) => {
    setReadStories(prev => {
      const next = prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id];
      localStorage.setItem("readStories", JSON.stringify(next));
      localStorage.setItem("storiesRead", next.length.toString());
      return next;
    });
  };

  const categories = ["All", "Kids Story", "Learning Story", "Career Story"];

  const filteredStories = SAMPLE_STORIES.filter(s => 
    activeCategory === "All" || s.category === activeCategory
  );

  if (selectedStory) {
    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="max-w-3xl mx-auto space-y-8 pb-20"
      >
        <button
          onClick={() => setSelectedStory(null)}
          className="flex items-center text-gray-500 hover:text-black transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to Stories
        </button>

        <img
          src={selectedStory.image}
          alt={selectedStory.title}
          className="w-full h-64 md:h-96 object-cover rounded-[2rem] shadow-lg"
          referrerPolicy="no-referrer"
        />

        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <span className="px-3 py-1 bg-orange-500 text-white text-xs font-bold rounded-full uppercase tracking-wider">
              {selectedStory.category}
            </span>
            <span className="text-gray-400 text-sm">{selectedStory.ageGroup}</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900">{selectedStory.title}</h1>
          <div className="flex items-center space-x-4 pt-2">
            <button className="flex items-center space-x-1 text-gray-500 hover:text-red-500 transition-colors">
              <Heart className="h-5 w-5" /> <span>Like</span>
            </button>
            <button className="flex items-center space-x-1 text-gray-500 hover:text-blue-500 transition-colors">
              <Share2 className="h-5 w-5" /> <span>Share</span>
            </button>
          </div>
        </div>

        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
          <p>{selectedStory.content}</p>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
          <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pt-8 border-t border-gray-100">
            <div className="space-y-1">
              <p className="text-sm font-bold text-gray-900">Finished reading?</p>
              <p className="text-xs text-gray-400">Mark this story as read to track your progress.</p>
            </div>
            <button 
              onClick={() => toggleRead(selectedStory.id)}
              className={`px-8 py-3 rounded-2xl font-bold transition-all flex items-center gap-2 ${
                readStories.includes(selectedStory.id)
                  ? "bg-green-500 text-white shadow-lg shadow-green-500/20"
                  : "bg-black text-white hover:bg-gray-800"
              }`}
            >
              {readStories.includes(selectedStory.id) ? (
                <><CheckCircle2 className="h-5 w-5" /> Read</>
              ) : (
                "Mark as Read"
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
        <h1 className="text-4xl font-bold tracking-tight">Story Hub</h1>
        <p className="text-gray-500 max-w-xl mx-auto">Inspiring stories for kids, students, and career seekers.</p>
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap ${
              activeCategory === cat ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20" : "bg-white text-gray-400 border border-gray-100"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredStories.map((story, idx) => (
            <motion.div
              key={story.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ delay: idx * 0.1 }}
              onClick={() => setSelectedStory(story)}
              className="group bg-white rounded-[2rem] border border-gray-100 overflow-hidden hover:shadow-2xl hover:shadow-orange-200/20 transition-all cursor-pointer"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={story.image}
                  alt={story.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {story.category === "Kids Story" && <Star className="h-3 w-3 text-orange-500" />}
                    {story.category === "Learning Story" && <GraduationCap className="h-3 w-3 text-orange-500" />}
                    {story.category === "Career Story" && <Briefcase className="h-3 w-3 text-orange-500" />}
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                      {story.category}
                    </span>
                  </div>
                  <span className="text-[10px] text-gray-400 font-bold">{story.ageGroup}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-orange-500 transition-colors">
                  {story.title}
                </h3>
                <p className="text-gray-500 text-sm line-clamp-2 leading-relaxed">
                  {story.excerpt}
                </p>
                <div className="pt-2 flex items-center text-sm font-bold text-orange-500">
                  Read Story <BookOpen className="ml-2 h-4 w-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
