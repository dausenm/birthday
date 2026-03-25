import { useState } from "react";
import InvoiceScreen from "./components/InvoiceScreen";
import GeneratingScreen from "./components/GeneratingScreen";
import { motion, AnimatePresence } from "framer-motion";
import SplashScreen from "./components/SplashScreen";
import FinalScreen from "./components/FinalScreen";

const steps = [
  {
    id: "intro",
    title: "Welcome to Callum's Birthday Planner! 🎉",
    image: "/images/intro.jpeg",
    options: ["Let's do this!"],
  },
  {
    id: "breakfast",
    title: "Step 1: Choose Your Birthday Breakfast 🥞 (In Bed Optional)",
    image: "/images/breakfast.jpeg",
    options: [
      "The Works (Eggs, Bacon, Biscuits)",
      "Loona's Brunch",
      "Sleep in, figure it out when we figure it out",
      "Mystery Pick (It's not Jack's)",
    ],
  },
  {
    id: "midday",
    title: "Step 2: Midday Fun 🌞",
    image: "/images/midday.jpg",
    options: [
      "Thrifting",
      "Greenway with Fred 🐶 (I know someone who chose this one already)",
      "Stay in & game",
      "My Pick",
    ],
  },
  {
    id: "afternoon",
    title: "Step 3: Afternoon Plans 🌆",
    image: "/images/afternoon.jpeg",
    options: [
      "Cuddle on the Couch and watch Bones",
      "Nap together",
      "Explore somewhere new",
      "Mystery 👀",
    ],
  },
  {
    id: "dinner",
    title: "Step 4: Feast",
    image: "/images/dinner.jpeg",
    options: [
      "Nice dinner out",
      "Cook together",
      "Takeout + cozy",
      "Casual Sit Down (Ramen? 👀)",
    ],
  },
];

export default function App() {
  const [stepIndex, setStepIndex] = useState(-1);
  const [choices, setChoices] = useState({});

  const currentStep = steps[stepIndex];

  const handleSelect = (option) => {
  setChoices((prev) => ({
    ...prev,
    [currentStep.id]: option,
  }));

  // If last step → go to loading screen
  if (stepIndex === steps.length - 1) {
    setStepIndex(steps.length); // loading screen index

    setTimeout(() => {
      setStepIndex(steps.length + 1); // invoice screen index
    }, 2000);
  } else {
    setStepIndex((prev) => prev + 1);
  }
};

  if (stepIndex === -1) {
    return <SplashScreen onStart={() => setStepIndex(0)} />;
  }

  // 🔄 Loading screen
  if (stepIndex === steps.length) {
    return <GeneratingScreen />;
  }

  // 🧾 Invoice
  if (stepIndex === steps.length + 1) {
    return (
      <InvoiceScreen
        choices={choices}
        onSubmit={() => setStepIndex(steps.length + 2)}
      />
    );
  }

  // 🎉 Final screen
  if (stepIndex === steps.length + 2) {
    return <FinalScreen />;
  }

  return (
    <div className="h-screen w-screen flex items-center justify-center bg-neutral-950 text-white">
      <div className="w-full max-w-md px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={stepIndex}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.35 }}
          >
            {/* IMAGE */}
            <div className="mb-6 w-full aspect-[3/4] rounded-2xl overflow-hidden bg-neutral-800">
              <img
                src={currentStep.image}
                alt="step visual"
                className="w-full h-full object-cover"
              />
            </div>

            {/* TITLE */}
            <h1 className="text-2xl font-semibold text-center mb-8">
              {currentStep.title}
            </h1>

            {/* OPTIONS */}
            <div className="flex flex-col gap-4">
              {currentStep.options.map((option) => (
                <button
                  key={option}
                  onClick={() => handleSelect(option)}
                  className="w-full py-4 rounded-2xl bg-neutral-800 hover:bg-neutral-700 transition duration-200 text-lg font-medium hover:scale-[1.02] active:scale-[0.98]"
                >
                  {option}
                </button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}