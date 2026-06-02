import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";

const questions = [
  "Мой ребёнок верит, что может справиться со школьными трудностями.",
  "Если задача кажется сложной, ребёнок всё равно пытается её решить.",
  "Мой ребёнок сохраняет спокойствие, когда сталкивается с проблемами.",
  "Он/она считает, что может хорошо выполнять большинство заданий.",
  "Даже если что-то идёт не так, ребёнок не бросает начатое дело.",
  "Ребёнок уверен в своей способности заводить новых друзей.",
  "Он/она умеет находить разные способы решения одной проблемы.",
  "Ребёнок знает, как настоять на своём в споре со сверстниками.",
  "Когда ребёнок совершает ошибку, он воспринимает это как опыт.",
  "Мой ребёнок чувствует себя уверенно в незнакомых ситуациях.",
];

const scaleLabels = [
  { value: 1, label: "Никогда" },
  { value: 2, label: "Редко" },
  { value: 3, label: "Иногда" },
  { value: 4, label: "Часто" },
  { value: 5, label: "Почти всегда" },
];

interface SurveyScreenProps {
  onComplete: (answers: number[]) => void;
}

export function SurveyScreen({ onComplete }: SurveyScreenProps) {
  const [answers, setAnswers] = useState<(number | null)[]>(Array(questions.length).fill(null));
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const topRef = useRef<HTMLDivElement>(null);

  const answered = answers.filter((a) => a !== null).length;
  const progress = (answered / questions.length) * 100;
  const allAnswered = answers.every((a) => a !== null);

  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [current]);

  const setAnswer = (value: number) => {
    const updated = [...answers];
    updated[current] = value;
    setAnswers(updated);
    if (current < questions.length - 1) {
      setTimeout(() => {
        setDirection(1);
        setCurrent((c) => c + 1);
      }, 300);
    }
  };

  const goTo = (idx: number) => {
    setDirection(idx > current ? 1 : -1);
    setCurrent(idx);
  };

  const handleSubmit = () => {
    if (allAnswered) onComplete(answers as number[]);
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: "linear-gradient(135deg, #fff0f5 0%, #fce4ec 50%, #fdf2f8 100%)" }}
      ref={topRef}
    >
      {/* Sticky top bar */}
      <div style={{
        background: "white",
        boxShadow: "0 1px 12px rgba(233,30,140,0.08)",
        position: "sticky",
        top: 0,
        zIndex: 10
      }}>
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-3">
            <span style={{ color: "#9e9e9e", fontSize: "14px" }}>
              Вопрос {current + 1} из {questions.length}
            </span>
            <span style={{
              background: "#fce4ec",
              color: "#e91e8c",
              borderRadius: "100px",
              padding: "3px 12px",
              fontSize: "13px",
              fontWeight: 600
            }}>
              {answered}/{questions.length} ответов
            </span>
          </div>

          {/* Progress bar */}
          <div style={{ height: "6px", background: "#fce4ec", borderRadius: "100px", overflow: "hidden" }}>
            <motion.div
              initial={false}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              style={{
                height: "100%",
                background: "linear-gradient(90deg, #f48fb1, #e91e8c)",
                borderRadius: "100px"
              }}
            />
          </div>

          {/* Dot navigation */}
          <div className="flex gap-1.5 mt-3 justify-center">
            {questions.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                style={{
                  width: i === current ? 20 : 8,
                  height: 8,
                  borderRadius: "100px",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  background: answers[i] !== null
                    ? (i === current ? "#e91e8c" : "#f48fb1")
                    : (i === current ? "#e91e8c" : "#fce4ec"),
                  flexShrink: 0,
                  padding: 0
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Question area */}
      <div className="flex-1 flex flex-col items-center justify-start py-8 px-4">
        <div className="w-full max-w-2xl">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              initial={{ opacity: 0, x: direction * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -40 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              <div style={{
                background: "white",
                borderRadius: "20px",
                boxShadow: "0 4px 30px rgba(233,30,140,0.08), 0 1px 4px rgba(0,0,0,0.04)",
                overflow: "hidden",
                marginBottom: "20px"
              }}>
                <div style={{ height: "3px", background: "linear-gradient(90deg, #f48fb1, #e91e8c, #f06292)" }} />

                <div className="p-6 md:p-8">
                  {/* Question text */}
                  <div className="flex items-start gap-4 mb-8">
                    <div style={{
                      minWidth: 36,
                      height: 36,
                      borderRadius: "10px",
                      background: "linear-gradient(135deg, #fce4ec, #fdf2f8)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#e91e8c",
                      fontWeight: 700,
                      fontSize: "15px"
                    }}>
                      {current + 1}
                    </div>
                    <p style={{ color: "#880e4f", lineHeight: 1.6, margin: 0, fontSize: "17px" }}>
                      {questions[current]}
                    </p>
                  </div>

                  {/* Scale — desktop horizontal */}
                  <div className="hidden sm:flex gap-2">
                    {scaleLabels.map(({ value, label }) => {
                      const selected = answers[current] === value;
                      return (
                        <motion.button
                          key={value}
                          onClick={() => setAnswer(value)}
                          whileHover={{ scale: 1.04 }}
                          whileTap={{ scale: 0.96 }}
                          style={{
                            flex: 1,
                            padding: "14px 8px",
                            borderRadius: "12px",
                            border: selected ? "2px solid #e91e8c" : "2px solid #fce4ec",
                            background: selected ? "linear-gradient(135deg, #fce4ec, #fdf2f8)" : "white",
                            cursor: "pointer",
                            textAlign: "center",
                            boxShadow: selected ? "0 2px 12px rgba(233,30,140,0.18)" : "none",
                            transition: "all 0.2s ease"
                          }}
                        >
                          <div style={{
                            width: 28,
                            height: 28,
                            borderRadius: "50%",
                            background: selected ? "#e91e8c" : "#fce4ec",
                            color: selected ? "white" : "#e91e8c",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            margin: "0 auto 8px",
                            fontWeight: 700,
                            fontSize: "13px",
                            transition: "all 0.2s ease"
                          }}>
                            {value}
                          </div>
                          <span style={{
                            fontSize: "12px",
                            color: selected ? "#e91e8c" : "#9e9e9e",
                            fontWeight: selected ? 600 : 400,
                            display: "block",
                            lineHeight: 1.3
                          }}>
                            {label}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>

                  {/* Scale — mobile vertical */}
                  <div className="flex sm:hidden flex-col gap-2">
                    {scaleLabels.map(({ value, label }) => {
                      const selected = answers[current] === value;
                      return (
                        <motion.button
                          key={value}
                          onClick={() => setAnswer(value)}
                          whileTap={{ scale: 0.97 }}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "12px",
                            padding: "14px 16px",
                            borderRadius: "12px",
                            border: selected ? "2px solid #e91e8c" : "2px solid #fce4ec",
                            background: selected ? "linear-gradient(135deg, #fce4ec, #fdf2f8)" : "white",
                            cursor: "pointer",
                            textAlign: "left",
                            width: "100%",
                            boxShadow: selected ? "0 2px 10px rgba(233,30,140,0.15)" : "none",
                            transition: "all 0.2s ease"
                          }}
                        >
                          <div style={{
                            width: 32,
                            height: 32,
                            borderRadius: "50%",
                            background: selected ? "#e91e8c" : "#fce4ec",
                            color: selected ? "white" : "#e91e8c",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontWeight: 700,
                            fontSize: "14px",
                            flexShrink: 0,
                            transition: "all 0.2s ease"
                          }}>
                            {selected ? <CheckCircle2 size={16} /> : value}
                          </div>
                          <span style={{
                            color: selected ? "#e91e8c" : "#374151",
                            fontWeight: selected ? 600 : 400,
                            fontSize: "15px"
                          }}>
                            {label}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation buttons */}
          <div className="flex items-center justify-between gap-3">
            <motion.button
              onClick={() => { setDirection(-1); setCurrent((c) => Math.max(0, c - 1)); }}
              disabled={current === 0}
              whileHover={current > 0 ? { scale: 1.03 } : {}}
              whileTap={current > 0 ? { scale: 0.97 } : {}}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                padding: "12px 20px",
                borderRadius: "12px",
                border: "2px solid #fce4ec",
                background: "white",
                cursor: current === 0 ? "not-allowed" : "pointer",
                opacity: current === 0 ? 0.4 : 1,
                color: "#e91e8c",
                fontSize: "14px",
                fontWeight: 500,
                transition: "all 0.2s"
              }}
            >
              <ChevronLeft size={18} />
              Назад
            </motion.button>

            {current < questions.length - 1 ? (
              <motion.button
                onClick={() => { setDirection(1); setCurrent((c) => Math.min(questions.length - 1, c + 1)); }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "12px 20px",
                  borderRadius: "12px",
                  border: "none",
                  background: "linear-gradient(135deg, #e91e8c, #f06292)",
                  color: "white",
                  cursor: "pointer",
                  fontSize: "14px",
                  fontWeight: 500,
                  boxShadow: "0 2px 12px rgba(233,30,140,0.28)"
                }}
              >
                Далее
                <ChevronRight size={18} />
              </motion.button>
            ) : (
              <motion.button
                onClick={handleSubmit}
                disabled={!allAnswered}
                whileHover={allAnswered ? { scale: 1.03, boxShadow: "0 6px 24px rgba(233,30,140,0.4)" } : {}}
                whileTap={allAnswered ? { scale: 0.97 } : {}}
                style={{
                  padding: "12px 24px",
                  borderRadius: "12px",
                  border: "none",
                  background: allAnswered
                    ? "linear-gradient(135deg, #e91e8c, #f06292)"
                    : "#fce4ec",
                  color: allAnswered ? "white" : "#f48fb1",
                  cursor: allAnswered ? "pointer" : "not-allowed",
                  fontSize: "14px",
                  fontWeight: 600,
                  boxShadow: allAnswered ? "0 2px 12px rgba(233,30,140,0.28)" : "none",
                  transition: "all 0.3s"
                }}
              >
                Получить результат
              </motion.button>
            )}
          </div>

          {/* Status hints */}
          {!allAnswered && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center mt-4"
              style={{ color: "#f48fb1", fontSize: "13px" }}
            >
              Осталось ответить: {questions.length - answered} из {questions.length}
            </motion.p>
          )}

          {allAnswered && current === questions.length - 1 && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 flex items-center justify-center gap-2"
              style={{
                background: "#fff0f5",
                border: "1px solid #f8bbd0",
                borderRadius: "12px",
                padding: "12px 16px",
                color: "#c2185b"
              }}
            >
              <CheckCircle2 size={16} />
              <span style={{ fontSize: "14px", fontWeight: 500 }}>
                Все вопросы отвечены! Нажмите «Получить результат».
              </span>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
