import { motion } from "framer-motion";

export default function SplashScreen({ onStart }) {
  return (
    <div className="h-screen w-screen flex items-center justify-center bg-neutral-950 text-white px-6">
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h1 className="text-3xl font-bold mb-4">
          Happy Birthday Callum 🎉
        </h1>

        <p className="text-neutral-400 mb-8">
          I made something for you...
        </p>

        <button
          onClick={onStart}
          className="px-6 py-3 rounded-2xl bg-white text-black font-medium hover:opacity-90 transition active:scale-[0.98]"
        >
          Start Your Day 💖
        </button>
      </motion.div>

    </div>
  );
}