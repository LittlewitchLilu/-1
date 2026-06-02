import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { WelcomeScreen } from "./components/WelcomeScreen";
import { SurveyScreen } from "./components/SurveyScreen";
import { ResultScreen } from "./components/ResultScreen";

type Screen = "welcome" | "survey" | "result";

export default function App() {
  const [screen, setScreen] = useState<Screen>("welcome");
  const [answers, setAnswers] = useState<number[]>([]);

  const handleStart = () => setScreen("survey");

  const handleComplete = (a: number[]) => {
    setAnswers(a);
    setScreen("result");
  };

  const handleRestart = () => {
    setAnswers([]);
    setScreen("welcome");
  };

  return (
    <div className="size-full" style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
      <AnimatePresence mode="wait">
        {screen === "welcome" && (
          <motion.div
            key="welcome"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="size-full"
          >
            <WelcomeScreen onStart={handleStart} />
          </motion.div>
        )}

        {screen === "survey" && (
          <motion.div
            key="survey"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.35 }}
            className="size-full"
          >
            <SurveyScreen onComplete={handleComplete} />
          </motion.div>
        )}

        {screen === "result" && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="size-full"
          >
            <ResultScreen answers={answers} onRestart={handleRestart} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
