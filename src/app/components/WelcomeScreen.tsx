import { motion } from "motion/react";
import { Brain, ClipboardList, Clock, Shield } from "lucide-react";

interface WelcomeScreenProps {
  onStart: () => void;
}

export function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 md:p-8" style={{ background: "linear-gradient(135deg, #fff0f5 0%, #fce4ec 50%, #fdf2f8 100%)" }}>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-2xl"
      >
        {/* Header badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="flex justify-center mb-6"
        >
          <span style={{
            background: "linear-gradient(135deg, #e91e8c, #f06292)",
            color: "white",
            borderRadius: "100px",
            padding: "6px 18px",
            fontSize: "13px",
            fontWeight: 500,
            letterSpacing: "0.03em"
          }}>
            Психологический опрос
          </span>
        </motion.div>

        {/* Main card */}
        <div style={{
          background: "white",
          borderRadius: "24px",
          boxShadow: "0 4px 40px rgba(233, 30, 140, 0.1), 0 1px 4px rgba(0,0,0,0.04)",
          overflow: "hidden"
        }}>
          {/* Top accent */}
          <div style={{ height: "4px", background: "linear-gradient(90deg, #f48fb1, #e91e8c, #f06292)" }} />

          <div className="p-8 md:p-12">
            {/* Icon */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5, type: "spring" }}
              className="flex justify-center mb-6"
            >
              <div style={{
                width: 72,
                height: 72,
                borderRadius: "20px",
                background: "linear-gradient(135deg, #fce4ec, #fdf2f8)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}>
                <Brain size={36} style={{ color: "#e91e8c" }} />
              </div>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-center mb-3"
              style={{ color: "#880e4f", lineHeight: 1.3 }}
            >
              Оценка родителем<br />самоэффективности ребёнка
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              style={{ color: "#6b7280", lineHeight: 1.7, maxWidth: "480px", margin: "0 auto 32px", textAlign: "center" }}
            >
              Данный опрос помогает оценить уровень самоэффективности вашего ребёнка —
              его веру в собственные возможности справляться с различными ситуациями.
              Результаты помогут лучше понять сильные стороны и зоны роста.
            </motion.p>

            {/* Instruction box */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              style={{
                background: "#fff0f5",
                border: "1px solid #f8bbd0",
                borderRadius: "14px",
                padding: "20px 24px",
                marginBottom: "32px"
              }}
            >
              <div className="flex gap-3">
                <ClipboardList size={20} style={{ color: "#e91e8c", flexShrink: 0, marginTop: 2 }} />
                <p style={{ color: "#880e4f", lineHeight: 1.6, margin: 0 }}>
                  Пожалуйста, прочитайте утверждения ниже. Основываясь на наблюдениях за поведением вашего ребёнка, оцените, насколько часто каждое утверждение справедливо для него.
                </p>
              </div>
            </motion.div>

            {/* Info pills */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="flex flex-wrap gap-3 justify-center mb-8"
            >
              {[
                { icon: <ClipboardList size={15} />, text: "10 вопросов" },
                { icon: <Clock size={15} />, text: "3–5 минут" },
                { icon: <Shield size={15} />, text: "Анонимно" },
              ].map((item, i) => (
                <div key={i} style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  background: "#fce4ec",
                  borderRadius: "100px",
                  padding: "6px 14px",
                  color: "#ad1457",
                  fontSize: "14px"
                }}>
                  <span style={{ color: "#e91e8c" }}>{item.icon}</span>
                  {item.text}
                </div>
              ))}
            </motion.div>

            {/* Start button */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="flex justify-center"
            >
              <motion.button
                onClick={onStart}
                whileHover={{ scale: 1.03, boxShadow: "0 8px 30px rgba(233, 30, 140, 0.35)" }}
                whileTap={{ scale: 0.97 }}
                style={{
                  background: "linear-gradient(135deg, #e91e8c, #f06292)",
                  color: "white",
                  border: "none",
                  borderRadius: "14px",
                  padding: "16px 48px",
                  cursor: "pointer",
                  boxShadow: "0 4px 20px rgba(233, 30, 140, 0.3)",
                  fontSize: "16px",
                  fontWeight: 600
                }}
              >
                Начать опрос
              </motion.button>
            </motion.div>
          </div>
        </div>

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.5 }}
          className="text-center mt-4"
          style={{ color: "#f48fb1", fontSize: "13px" }}
        >
          Данные используются исключительно в исследовательских целях
        </motion.p>
      </motion.div>
    </div>
  );
}
