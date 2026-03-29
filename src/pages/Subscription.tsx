import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, CreditCard, Smartphone, ShieldCheck, Zap, Star, Loader2, X, Smartphone as Paytm, Smartphone as GPay, Smartphone as PhonePe, QrCode, Tag } from "lucide-react";
import confetti from "canvas-confetti";

const PLANS = [
  { name: "Free", price: "0", color: "bg-green-500", features: ["Limited stories", "Basic job board", "No AI Assistant"] },
  { name: "Silver", price: "199", color: "bg-blue-500", features: ["Unlimited stories", "WFH job alerts", "Basic AI Assistant"] },
  { name: "Gold", price: "399", color: "bg-yellow-500", features: ["Priority jobs", "LKG-SSLC videos", "Full AI Assistant"] },
  { name: "Platinum", price: "499", color: "bg-purple-500", features: ["All features", "Resume reviews", "Direct job referrals"] },
];

export default function Subscription() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [step, setStep] = useState(1);
  const [selectedPlan, setSelectedPlan] = useState<any>(null);
  const [showRazorpay, setShowRazorpay] = useState(false);

  const handlePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setShowRazorpay(false);
      setStep(2);
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#F97316', '#4F46E5', '#F59E0B']
      });
    }, 2000);
  };

  if (step === 2) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md mx-auto text-center space-y-8 py-20"
      >
        <div className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8">
          <CheckCircle2 className="h-12 w-12" />
        </div>
        <h1 className="text-4xl font-bold tracking-tight">Welcome to {selectedPlan?.name} Premium!</h1>
        <p className="text-gray-500">
          Your subscription is now active. You have full access to all premium features of the {selectedPlan?.name} plan.
        </p>
        <button
          onClick={() => window.location.href = "/"}
          className="w-full py-4 bg-orange-500 text-white rounded-2xl font-bold hover:bg-orange-600 transition-all shadow-lg shadow-orange-500/20"
        >
          Go to Dashboard
        </button>
      </motion.div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-16 py-8 pb-20">
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Premium Plans</h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto">
          Choose the plan that's right for your career and learning journey.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {PLANS.map(plan => (
          <motion.div
            key={plan.name}
            whileHover={{ y: -8 }}
            className={`bg-white rounded-[2.5rem] border border-gray-100 p-8 space-y-8 flex flex-col shadow-sm hover:shadow-xl transition-all ${
              plan.name === "Gold" ? "ring-4 ring-orange-500/10 border-orange-500" : ""
            }`}
          >
            <div className="space-y-2">
              <div className={`w-12 h-12 ${plan.color} rounded-2xl flex items-center justify-center text-white mb-4`}>
                <Zap className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold">{plan.name}</h3>
              <div className="flex items-baseline space-x-1">
                <span className="text-4xl font-bold">₹{plan.price}</span>
                <span className="text-gray-400">/month</span>
              </div>
            </div>
            <ul className="space-y-4 flex-1">
              {plan.features.map(item => (
                <li key={item} className="flex items-center space-x-3 text-gray-500 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-orange-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={() => { setSelectedPlan(plan); setShowRazorpay(true); }}
              className={`w-full py-4 rounded-2xl font-bold transition-all ${
                plan.name === "Free" 
                  ? "bg-gray-50 text-gray-400 cursor-not-allowed" 
                  : "bg-black text-white hover:bg-gray-800 shadow-lg shadow-black/10"
              }`}
            >
              {plan.name === "Free" ? "Current Plan" : "Get Started"}
            </button>
          </motion.div>
        ))}
      </div>

      {/* Razorpay Mock Modal */}
      <AnimatePresence>
        {showRazorpay && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white w-full max-w-md rounded-[2.5rem] overflow-hidden shadow-2xl"
            >
              {/* Razorpay Header */}
              <div className="bg-[#1A1A1A] p-6 text-white flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center">
                    <span className="text-white font-bold">N</span>
                  </div>
                  <div>
                    <h3 className="font-bold">NAVDRASH</h3>
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest">Razorpay Secure</p>
                  </div>
                </div>
                <button onClick={() => setShowRazorpay(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Razorpay Content */}
              <div className="p-8 space-y-8">
                <div className="flex justify-between items-center">
                  <div className="space-y-1">
                    <p className="text-xs text-gray-400 uppercase font-bold tracking-widest">Amount to Pay</p>
                    <p className="text-3xl font-bold text-gray-900">₹{selectedPlan?.price}</p>
                  </div>
                  <div className="px-4 py-2 bg-orange-50 rounded-xl border border-orange-100 flex items-center gap-2">
                    <Tag className="h-4 w-4 text-orange-500" />
                    <span className="text-xs font-bold text-orange-600">Apply Coupon</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Payment Methods</p>
                  <div className="grid grid-cols-1 gap-2">
                    {[
                      { name: "UPI (GPay, PhonePe, Paytm)", icon: Smartphone, color: "text-purple-600" },
                      { name: "Debit/Credit Card", icon: CreditCard, color: "text-blue-600" },
                      { name: "Net Banking", icon: ShieldCheck, color: "text-green-600" },
                      { name: "QR Code", icon: QrCode, color: "text-orange-600" },
                    ].map(method => (
                      <button
                        key={method.name}
                        onClick={handlePayment}
                        className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 flex items-center justify-between hover:bg-gray-100 transition-colors group"
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm ${method.color}`}>
                            <method.icon className="h-5 w-5" />
                          </div>
                          <span className="text-sm font-bold text-gray-700">{method.name}</span>
                        </div>
                        <ChevronRight className="h-4 w-4 text-gray-300 group-hover:text-gray-500 transition-colors" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-center gap-2 text-[10px] text-gray-400 uppercase tracking-widest font-bold">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Verified by Razorpay</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

import { ChevronRight } from "lucide-react";
