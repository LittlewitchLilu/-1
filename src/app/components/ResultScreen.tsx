import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { RotateCcw, TrendingUp, AlertCircle, Zap } from "lucide-react";

interface ResultScreenProps {
  answers: number[];
  onRestart: () => void;
}

type Level = "low" | "medium" | "high";

interface ResultInfo {
  level: Level;
  title: string;
  range: string;
  description: string;
  accentColor: string;
  lightBg: string;
  borderColor: string;
  icon: React.ReactNode;
}

function getResult(score: number): ResultInfo {
  if (score <= 24) {
    return {
      level: "low",
      title: "Низкая самоэффективность",
      range: "10–24 балла",
      description:
        "Ребёнок тревожен, зависим от мнения взрослых, избегает инициативы. Ему может требоваться дополнительная поддержка и ободрение при столкновении с новыми задачами.",
      accentColor: "#f06292",
      lightBg: "#fce4ec",
      borderColor: "#f8bbd0",
      icon: <AlertCircle size={36} style={{ color: "#e91e8c" }} />,
    };
  }
  if (score <= 39) {
    return {
      level: "medium",
      title: "Средняя самоэффективность",
      range: "25–39 баллов",
      description:
        "Ребёнок уверен в знакомых ситуациях, но в стрессовых обстоятельствах может испытывать затруднения. Хороший потенциал для роста при поддержке.",
      accentColor: "#e91e8c",
      lightBg: "#fdf2f8",
      borderColor: "#f8bbd0",
      icon: <TrendingUp size={36} style={{ color: "#e91e8c" }} />,
    };
  }
  return {
    level: "high",
    title: "Высокая самоэффективность",
    range: "40–50 баллов",
    description:
      "Ребёнок автономен, устойчив к неудачам и активно осваивает новые навыки. Он верит в свои силы и смело встречает вызовы.",
    accentColor: "#c2185b",
    lightBg: "#fff0f5",
    borderColor: "#f48fb1",
    icon: <Zap size={36} style={{ color: "#c2185b" }} />,
  };
}

const scaleLabels = ["Никогда", "Редко", "Иногда", "Часто", "Почти всегда"];
const questions = [
  "Верит, что может справиться со школьными трудностями",
  "Пытается решить сложную задачу",
  "Сохраняет спокойствие при проблемах",
  "Считает, что может хорошо выполнять задания",
  "Не бросает начатое дело",
  "Уверен в способности заводить друзей",
  "Находит разные способы решения проблем",
  "Умеет настоять на своём в споре",
  "Воспринимает ошибки как опыт",
  "Чувствует себя уверенно в незнакомых ситуациях",
];

export function ResultScreen({ answers, onRestart }: ResultScreenProps) {
  const score = answers.reduce((sum, a) => sum + a, 0);
  const result = getResult(score);
  const [animScore, setAnimScore] = useState(0);
  const maxScore = 50;
  const percent = (score / maxScore) * 100;

  useEffect(() => {
    let start = 0;
    const step = Math.ceil(score / 40);
    const timer = setInterval(() => {
      start += step;
      if (start >= score) {
        setAnimScore(score);
        clearInterval(timer);
      } else {
        setAnimScore(start);
      }
    }, 30);
    return () => clearInterval(timer);
  }, [score]);

  return (
    <div
      className="min-h-screen py-8 px-4"
      style={{ background: "linear-gradient(135deg, #fff0f5 0%, #fce4ec 50%, #fdf2f8 100%)" }}
    >
      <div className="max-w-2xl mx-auto">

        {/* Score card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.93, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          style={{
            background: "white",
            borderRadius: "24px",
            boxShadow: "0 4px 40px rgba(233,30,140,0.1), 0 1px 4px rgba(0,0,0,0.04)",
            overflow: "hidden",
            marginBottom: "20px"
          }}
        >
          <div style={{ height: "4px", background: "linear-gradient(90deg, #f48fb1, #e91e8c, #f06292)" }} />

          <div className="p-8 text-center">
            {/* Icon */}
            <motion.div
              initial={{ scale: 0, rotate: -15 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              style={{
                width: 80,
                height: 80,
                borderRadius: "22px",
                background: "linear-gradient(135deg, #fce4ec, #fdf2f8)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 20px"
              }}
            >
              {result.icon}
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
              <p style={{ color: "#f48fb1", fontSize: "14px", marginBottom: "4px" }}>Общий балл</p>

              <div style={{ display: "flex", alignItems: "baseline", justifyContent: "center", gap: "4px", marginBottom: "8px" }}>
                <span style={{ fontSize: "64px", fontWeight: 700, color: result.accentColor, lineHeight: 1 }}>
                  {animScore}
                </span>
                <span style={{ color: "#f48fb1", fontSize: "22px" }}>/ 50</span>
              </div>

              {/* Score bar */}
              <div style={{
                height: "10px",
                background: "#fce4ec",
                borderRadius: "100px",
                margin: "16px auto",
                maxWidth: "360px",
                overflow: "hidden"
              }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${percent}%` }}
                  transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
                  style={{
                    height: "100%",
                    background: `linear-gradient(90deg, #f48fb1, ${result.accentColor})`,
                    borderRadius: "100px"
                  }}
                />
              </div>

              {/* Range pill */}
              <span style={{
                display: "inline-block",
                background: result.lightBg,
                border: `1px solid ${result.borderColor}`,
                color: result.accentColor,
                borderRadius: "100px",
                padding: "4px 16px",
                fontSize: "13px",
                fontWeight: 600,
                marginBottom: "16px"
              }}>
                {result.range}
              </span>

              <h2 style={{ color: "#880e4f", marginBottom: "12px" }}>{result.title}</h2>

              <p style={{ color: "#6b7280", lineHeight: 1.7, maxWidth: "420px", margin: "0 auto" }}>
                {result.description}
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Answers breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          style={{
            background: "white",
            borderRadius: "20px",
            boxShadow: "0 2px 20px rgba(233,30,140,0.07)",
            padding: "24px",
            marginBottom: "24px"
          }}
        >
          <h3 style={{ color: "#880e4f", margin: "0 0 16px" }}>Ваши ответы</h3>
          <div className="flex flex-col gap-2">
            {answers.map((answer, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.55 + i * 0.05 }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "10px 14px",
                  background: "#fff8fb",
                  borderRadius: "10px",
                  border: "1px solid #fce4ec"
                }}
              >
                <span style={{
                  minWidth: 24,
                  height: 24,
                  borderRadius: "6px",
                  background: "#fce4ec",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "12px",
                  fontWeight: 600,
                  color: "#e91e8c",
                  flexShrink: 0
                }}>
                  {i + 1}
                </span>
                <p style={{ flex: 1, margin: 0, fontSize: "13px", color: "#555", lineHeight: 1.4 }}>
                  {questions[i]}
                </p>
                <span style={{
                  minWidth: 90,
                  textAlign: "center",
                  padding: "3px 10px",
                  borderRadius: "100px",
                  background: result.lightBg,
                  border: `1px solid ${result.borderColor}`,
                  color: result.accentColor,
                  fontSize: "12px",
                  fontWeight: 600,
                  flexShrink: 0
                }}>
                  {answer} — {scaleLabels[answer - 1]}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Restart button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="flex justify-center pb-8"
        >
          <motion.button
            onClick={onRestart}
            whileHover={{ scale: 1.04, boxShadow: "0 6px 24px rgba(233,30,140,0.35)" }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "14px 36px",
              borderRadius: "14px",
              border: "none",
              background: "linear-gradient(135deg, #e91e8c, #f06292)",
              color: "white",
              cursor: "pointer",
              fontWeight: 600,
              fontSize: "15px",
              boxShadow: "0 4px 16px rgba(233,30,140,0.28)"
            }}
          >
            <RotateCcw size={18} />
            Пройти ещё раз
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
