import { motion } from "framer-motion";

export default function FinalScreen() {
  return (
    <div className="h-screen w-screen flex items-center justify-center bg-neutral-950 text-white px-6">
      
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <h1 className="text-3xl font-bold mb-4">
          It's a date 💖
        </h1>

        <p className="text-neutral-400 mb-6">
          Your birthday has officially been planned.
        </p>

        <p className="text-sm text-neutral-500">
          I love you. Happy Birthday ❤️
        </p>
      </motion.div>

    </div>
  );
}