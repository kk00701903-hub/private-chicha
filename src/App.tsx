
import { useState } from "react";

const hanjaData: Record<string, { name: string; parts: string[]; story: string }> = {
  "天": {
    name: "하늘 천",
    parts: ["大 (큰 대)", "一 (한 일)"],
    story: "아주 큰 사람(大) 머리 위에 선 하나(一)가 딱 그어져 있어 — 그 선 너머가 바로 '하늘'이야! 사람이 올려다볼 수 있는 끝이 하늘이지?"
  },
  "地": {
    name: "땅 지",
    parts: ["土 (흙 토)", "也 (뱀 야)"],
    story: "흙(土) 위에 뱀(也)이 배를 깔고 기어다니는 곳 — 그게 바로 '땅'이야! 뱀은 땅바닥 전문가잖아?"
  },
  "玄": {
    name: "검을 현",
    parts: ["亠 (머리 두)", "幺 (가는 실 요)"],
    story: "머리(亠) 아래로 아주 가느다란 실(幺)이 꼬여 있는데, 너무 가늘어서 빛이 없으면 보이지도 않아 — 그래서 '검다'는 뜻이야!"
  },
  "黃": {
    name: "누를 황",
    parts: ["田 (밭 전)", "廿 (볏단)", "人 (사람 인)"],
    story: "가을에 밭(田)에 볏단(廿)이 주렁주렁 쌓이면 사람(人)이 환호성을 질러 — 온 세상이 누렇게 물든 황금빛 풍경이지!"
  },
  "明": {
    name: "밝을 명",
    parts: ["日 (해 일)", "月 (달 월)"],
    story: "해(日)랑 달(月)이 동시에 떠 있으면 얼마나 밝겠어?! 24시간 빛이 넘쳐서 그냥 '밝다'는 뜻이 됐어!"
  },
  "信": {
    name: "믿을 신",
    parts: ["人 (사람 인)", "言 (말씀 언)"],
    story: "사람(人)이 한 말(言)은 지켜야 해 — 사람의 말을 믿는 것, 그게 바로 '신뢰'야! 말을 안 지키면 사람도 아니지?"
  },
  "男": {
    name: "사내 남",
    parts: ["田 (밭 전)", "力 (힘 력)"],
    story: "옛날 남자(男)의 역할은 밭(田)에서 온 힘(力)을 다해 일하는 것이었어 — 땀 뻘뻘 흘리며 밭 갈던 사람이 바로 '사내'야!"
  },
  "女": {
    name: "여자 녀",
    parts: ["女 (기본 부수 — 두 손을 모으고 앉은 모습)"],
    story: "두 손을 곱게 모으고 단정히 앉아 있는 사람의 모습을 옆에서 본 거야 — 그 우아한 자세가 바로 '여자'를 나타내는 글자야!"
  },
  "父": {
    name: "아버지 부",
    parts: ["又 (오른손 우)", "丨 (도끼)"],
    story: "손(又)에 도끼(丨)를 꽉 쥐고 나무를 패는 사람 — 옛날엔 집을 지키고 땔감을 구해오는 게 '아버지'의 일이었어!"
  },
  "母": {
    name: "어머니 모",
    parts: ["女 (여자 녀)", "· · (젖을 나타내는 점 두 개)"],
    story: "여자(女) 글자 가운데에 점 두 개(··)를 콕콕 찍으면 '어머니'가 돼 — 아기에게 젖을 먹이는 모습이 그대로 담겨 있지!"
  }
};

const hanjaList = Object.keys(hanjaData);

const cardColors = [
  { bg: "linear-gradient(135deg,#6366f1,#3b82f6)", light: "#eef2ff", accent: "#4f46e5", border: "#a5b4fc", badge: "#e0e7ff", badgeText: "#4338ca" },
  { bg: "linear-gradient(135deg,#10b981,#0d9488)", light: "#ecfdf5", accent: "#059669", border: "#6ee7b7", badge: "#d1fae5", badgeText: "#065f46" },
  { bg: "linear-gradient(135deg,#8b5cf6,#7c3aed)", light: "#f5f3ff", accent: "#7c3aed", border: "#c4b5fd", badge: "#ede9fe", badgeText: "#5b21b6" },
  { bg: "linear-gradient(135deg,#f59e0b,#ea580c)", light: "#fffbeb", accent: "#d97706", border: "#fcd34d", badge: "#fef3c7", badgeText: "#92400e" },
  { bg: "linear-gradient(135deg,#f43f5e,#ec4899)", light: "#fff1f2", accent: "#e11d48", border: "#fda4af", badge: "#ffe4e6", badgeText: "#9f1239" },
  { bg: "linear-gradient(135deg,#06b6d4,#0ea5e9)", light: "#ecfeff", accent: "#0891b2", border: "#67e8f9", badge: "#cffafe", badgeText: "#155e75" },
  { bg: "linear-gradient(135deg,#84cc16,#22c55e)", light: "#f7fee7", accent: "#65a30d", border: "#bef264", badge: "#ecfccb", badgeText: "#365314" },
  { bg: "linear-gradient(135deg,#d946ef,#ec4899)", light: "#fdf4ff", accent: "#c026d3", border: "#f0abfc", badge: "#fae8ff", badgeText: "#701a75" },
  { bg: "linear-gradient(135deg,#f97316,#ef4444)", light: "#fff7ed", accent: "#ea580c", border: "#fdba74", badge: "#ffedd5", badgeText: "#7c2d12" },
  { bg: "linear-gradient(135deg,#14b8a6,#06b6d4)", light: "#f0fdfa", accent: "#0d9488", border: "#5eead4", badge: "#ccfbf1", badgeText: "#134e4a" },
];

type Mode = "home" | "study" | "quiz";
type QuizStage = "question" | "answered";

function shuffleArray<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

function generateOptions(correct: string, all: string[]): string[] {
  const others = all.filter(k => k !== correct);
  const picked = shuffleArray(others).slice(0, 3);
  return shuffleArray([correct, ...picked]);
}

export default function App() {
  const [mode, setMode] = useState<Mode>("home");
  const [currentIdx, setCurrentIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [studiedSet, setStudiedSet] = useState<Set<number>>(new Set());

  const [quizOrder, setQuizOrder] = useState<number[]>([]);
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizStage, setQuizStage] = useState<QuizStage>("question");
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [options, setOptions] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  const color = cardColors[currentIdx % cardColors.length];

  const handleFlip = () => {
    setFlipped(f => !f);
    if (!flipped) setStudiedSet(prev => new Set(prev).add(currentIdx));
  };

  const goNext = () => {
    setFlipped(false);
    setTimeout(() => setCurrentIdx(i => (i + 1) % hanjaList.length), 120);
  };

  const goPrev = () => {
    setFlipped(false);
    setTimeout(() => setCurrentIdx(i => (i - 1 + hanjaList.length) % hanjaList.length), 120);
  };

  const goToCard = (idx: number) => {
    setFlipped(false);
    setTimeout(() => setCurrentIdx(idx), 120);
  };

  const startQuiz = () => {
    const order = shuffleArray(hanjaList.map((_, i) => i));
    setQuizOrder(order);
    setQuizIdx(0);
    setScore(0);
    setQuizDone(false);
    setQuizStage("question");
    setSelectedOption(null);
    const firstChar = hanjaList[order[0]];
    setOptions(generateOptions(hanjaData[firstChar].name, hanjaList.map(k => hanjaData[k].name)));
    setMode("quiz");
  };

  const handleQuizAnswer = (opt: string) => {
    if (quizStage !== "question") return;
    setSelectedOption(opt);
    setQuizStage("answered");
    const correctName = hanjaData[hanjaList[quizOrder[quizIdx]]].name;
    if (opt === correctName) setScore(s => s + 1);
  };

  const nextQuiz = () => {
    const next = quizIdx + 1;
    if (next >= quizOrder.length) {
      setQuizDone(true);
    } else {
      setQuizIdx(next);
      setQuizStage("question");
      setSelectedOption(null);
      const nextChar = hanjaList[quizOrder[next]];
      setOptions(generateOptions(hanjaData[nextChar].name, hanjaList.map(k => hanjaData[k].name)));
    }
  };

  const currentChar = hanjaList[currentIdx];
  const currentData = hanjaData[currentChar];

  const quizChar = mode === "quiz" && !quizDone && quizOrder.length > 0 ? hanjaList[quizOrder[quizIdx]] : "";
  const quizData = quizChar ? hanjaData[quizChar] : null;
  const correctName = quizData?.name ?? "";
  const quizColor = quizOrder.length > 0 ? cardColors[quizOrder[quizIdx] % cardColors.length] : cardColors[0];

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg,#f0f4ff 0%,#faf5ff 50%,#f0fdf4 100%)", fontFamily: "'Segoe UI',system-ui,sans-serif", userSelect: "none" }}>
      {/* Header */}
      <header style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(255,255,255,0.85)", backdropFilter: "blur(12px)", borderBottom: "1px solid #e2e8f0", boxShadow: "0 1px 8px rgba(0,0,0,0.06)" }}>
        <div style={{ maxWidth: 600, margin: "0 auto", padding: "12px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <button onClick={() => { setMode("home"); setFlipped(false); setCurrentIdx(0); }} style={{ display: "flex", alignItems: "center", gap: 10, background: "none", border: "none", cursor: "pointer" }}>
            <span style={{ fontSize: 28 }}>🀄</span>
            <div style={{ textAlign: "left" }}>
              <div style={{ fontWeight: 900, color: "#1e293b", fontSize: 16, lineHeight: 1.2 }}>한자 마스터</div>
              <div style={{ fontSize: 11, color: "#94a3b8", fontWeight: 600 }}>중2 한문 시험 대비</div>
            </div>
          </button>
          {mode !== "home" && (
            <div style={{ display: "flex", gap: 8 }}>
              <button
                onClick={() => { setMode("study"); setFlipped(false); }}
                style={{ padding: "6px 14px", borderRadius: 20, border: "none", cursor: "pointer", fontSize: 12, fontWeight: 800, background: mode === "study" ? "#4f46e5" : "#f1f5f9", color: mode === "study" ? "#fff" : "#64748b", boxShadow: mode === "study" ? "0 2px 8px rgba(79,70,229,0.4)" : "none", transition: "all 0.2s" }}
              >📖 학습</button>
              <button
                onClick={startQuiz}
                style={{ padding: "6px 14px", borderRadius: 20, border: "none", cursor: "pointer", fontSize: 12, fontWeight: 800, background: mode === "quiz" ? "#f43f5e" : "#f1f5f9", color: mode === "quiz" ? "#fff" : "#64748b", boxShadow: mode === "quiz" ? "0 2px 8px rgba(244,63,94,0.4)" : "none", transition: "all 0.2s" }}
              >🎯 퀴즈</button>
            </div>
          )}
        </div>
      </header>

      <main style={{ maxWidth: 600, margin: "0 auto", padding: "0 16px 60px" }}>

        {/* ── HOME ── */}
        {mode === "home" && (
          <div style={{ paddingTop: 32, display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 52, marginBottom: 8 }}>📚</div>
              <h1 style={{ fontSize: 28, fontWeight: 900, color: "#1e293b", margin: "0 0 8px" }}>한자 파자 암기장</h1>
              <p style={{ color: "#64748b", fontSize: 14, lineHeight: 1.7, margin: 0 }}>
                한자를 쪼개고, 스토리로 외우자!<br />
                중2 한문 시험 범위 <strong style={{ color: "#4f46e5" }}>10글자</strong> 완전 정복 🔥
              </p>
            </div>

            {/* Character grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 10, width: "100%" }}>
              {hanjaList.map((char, idx) => {
                const c = cardColors[idx % cardColors.length];
                return (
                  <button key={char} onClick={() => { setCurrentIdx(idx); setFlipped(false); setMode("study"); }}
                    style={{ aspectRatio: "1", borderRadius: 18, background: c.bg, border: "none", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", cursor: "pointer", boxShadow: "0 4px 12px rgba(0,0,0,0.15)", transition: "transform 0.15s", gap: 2 }}
                    onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.08)")}
                    onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                  >
                    <span style={{ color: "#fff", fontSize: 26, fontWeight: 900, textShadow: "0 1px 4px rgba(0,0,0,0.25)" }}>{char}</span>
                    <span style={{ color: "rgba(255,255,255,0.8)", fontSize: 10, fontWeight: 700 }}>{hanjaData[char].name.split(" ")[1]}</span>
                  </button>
                );
              })}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 12, width: "100%" }}>
              <button onClick={() => { setCurrentIdx(0); setFlipped(false); setMode("study"); }}
                style={{ width: "100%", padding: "16px", borderRadius: 20, background: "linear-gradient(135deg,#6366f1,#3b82f6)", color: "#fff", fontWeight: 900, fontSize: 17, border: "none", cursor: "pointer", boxShadow: "0 6px 20px rgba(99,102,241,0.4)", transition: "transform 0.15s, box-shadow 0.15s" }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 10px 24px rgba(99,102,241,0.45)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 6px 20px rgba(99,102,241,0.4)"; }}
              >📖 학습 시작하기</button>
              <button onClick={startQuiz}
                style={{ width: "100%", padding: "16px", borderRadius: 20, background: "linear-gradient(135deg,#f43f5e,#ec4899)", color: "#fff", fontWeight: 900, fontSize: 17, border: "none", cursor: "pointer", boxShadow: "0 6px 20px rgba(244,63,94,0.4)", transition: "transform 0.15s, box-shadow 0.15s" }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 10px 24px rgba(244,63,94,0.45)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 6px 20px rgba(244,63,94,0.4)"; }}
              >🎯 퀴즈 바로 풀기</button>
            </div>
            <p style={{ color: "#94a3b8", fontSize: 12, textAlign: "center" }}>카드를 클릭하면 뒤집혀서 파자 분석과 스토리를 볼 수 있어요 ✨</p>
          </div>
        )}

        {/* ── STUDY ── */}
        {mode === "study" && (
          <div style={{ paddingTop: 24, display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
            {/* Progress bar */}
            <div style={{ width: "100%" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#94a3b8", fontWeight: 700, marginBottom: 6 }}>
                <span>진도 {currentIdx + 1} / {hanjaList.length}</span>
                <span style={{ color: "#10b981" }}>학습 완료: {studiedSet.size}개 ✅</span>
              </div>
              <div style={{ width: "100%", height: 8, background: "#e2e8f0", borderRadius: 99, overflow: "hidden" }}>
                <div style={{ height: "100%", background: color.bg, borderRadius: 99, width: `${((currentIdx + 1) / hanjaList.length) * 100}%`, transition: "width 0.4s ease" }} />
              </div>
            </div>

            {/* Flip Card */}
            <div style={{ width: "100%", perspective: "1000px", cursor: "pointer" }} onClick={handleFlip}>
              <div style={{ position: "relative", height: 340, transition: "transform 0.55s cubic-bezier(0.4,0.2,0.2,1)", transformStyle: "preserve-3d", transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}>
                {/* FRONT */}
                <div style={{ position: "absolute", inset: 0, borderRadius: 28, background: color.bg, boxShadow: "0 12px 40px rgba(0,0,0,0.18)", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                  <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 12, fontWeight: 800, letterSpacing: 3, textTransform: "uppercase", marginBottom: 16 }}>탭해서 뒤집기 👆</div>
                  <div style={{ color: "#fff", fontWeight: 900, fontSize: 128, lineHeight: 1, textShadow: "0 4px 16px rgba(0,0,0,0.2)" }}>{currentChar}</div>
                  <div style={{ marginTop: 16, background: "rgba(255,255,255,0.2)", backdropFilter: "blur(4px)", borderRadius: 99, padding: "8px 24px" }}>
                    <span style={{ color: "#fff", fontWeight: 800, fontSize: 20, letterSpacing: 1 }}>{currentData.name}</span>
                  </div>
                </div>
                {/* BACK */}
                <div style={{ position: "absolute", inset: 0, borderRadius: 28, background: color.light, border: `2px solid ${color.border}`, boxShadow: "0 12px 40px rgba(0,0,0,0.10)", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", transform: "rotateY(180deg)", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 24 }}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
                    <div style={{ fontSize: 48, fontWeight: 900, color: color.accent, flexShrink: 0 }}>{currentChar}</div>
                    <div>
                      <div style={{ fontWeight: 900, fontSize: 18, color: color.accent }}>{currentData.name}</div>
                      <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 2 }}>탭해서 앞면 보기</div>
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 800, color: "#94a3b8", textTransform: "uppercase", letterSpacing: 2, marginBottom: 10 }}>🧩 파자 분석</div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {currentData.parts.map((p, i) => (
                        <span key={i} style={{ background: color.badge, color: color.badgeText, fontSize: 13, fontWeight: 700, padding: "6px 14px", borderRadius: 99, border: `1px solid ${color.border}` }}>{p}</span>
                      ))}
                    </div>
                  </div>
                  <div style={{ background: "rgba(255,255,255,0.85)", border: `1px solid ${color.border}`, borderRadius: 18, padding: 16 }}>
                    <div style={{ fontSize: 11, fontWeight: 800, color: "#94a3b8", textTransform: "uppercase", letterSpacing: 2, marginBottom: 8 }}>💡 암기 스토리</div>
                    <p style={{ color: "#374151", fontSize: 14, lineHeight: 1.7, fontWeight: 500, margin: 0 }}>{currentData.story}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation buttons */}
            <div style={{ display: "flex", gap: 12, width: "100%" }}>
              <button onClick={goPrev} style={{ flex: 1, padding: "14px", borderRadius: 18, background: "#fff", border: "1.5px solid #e2e8f0", color: "#475569", fontWeight: 800, fontSize: 14, cursor: "pointer", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", transition: "all 0.15s" }}>← 이전</button>
              <button onClick={() => setFlipped(false)} style={{ padding: "14px 18px", borderRadius: 18, background: color.bg, border: "none", color: "#fff", fontWeight: 800, fontSize: 16, cursor: "pointer", boxShadow: "0 4px 12px rgba(0,0,0,0.15)", transition: "all 0.15s" }}>🔄</button>
              <button onClick={goNext} style={{ flex: 1, padding: "14px", borderRadius: 18, background: "#fff", border: "1.5px solid #e2e8f0", color: "#475569", fontWeight: 800, fontSize: 14, cursor: "pointer", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", transition: "all 0.15s" }}>다음 →</button>
            </div>

            {/* Quick nav strip */}
            <div style={{ width: "100%" }}>
              <div style={{ fontSize: 11, fontWeight: 800, color: "#94a3b8", textTransform: "uppercase", letterSpacing: 2, marginBottom: 8 }}>빠른 이동</div>
              <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 4 }}>
                {hanjaList.map((char, idx) => {
                  const c = cardColors[idx % cardColors.length];
                  const isActive = idx === currentIdx;
                  const isStudied = studiedSet.has(idx);
                  return (
                    <button key={char} onClick={() => goToCard(idx)}
                      style={{ flexShrink: 0, width: 44, height: 44, borderRadius: 14, background: c.bg, border: isActive ? "3px solid #4f46e5" : isStudied ? "2px solid #10b981" : "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", opacity: isActive ? 1 : 0.55, transform: isActive ? "scale(1.15)" : "scale(1)", transition: "all 0.15s", boxShadow: isActive ? "0 0 0 3px rgba(79,70,229,0.3)" : "none" }}>
                      <span style={{ color: "#fff", fontWeight: 900, fontSize: 18 }}>{char}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ── QUIZ ── */}
        {mode === "quiz" && !quizDone && quizData && (
          <div style={{ paddingTop: 24, display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
            <div style={{ width: "100%" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#94a3b8", fontWeight: 700, marginBottom: 6 }}>
                <span>문제 {quizIdx + 1} / {quizOrder.length}</span>
                <span style={{ color: "#10b981", fontWeight: 800 }}>점수 {score}점 🏆</span>
              </div>
              <div style={{ width: "100%", height: 8, background: "#e2e8f0", borderRadius: 99, overflow: "hidden" }}>
                <div style={{ height: "100%", background: "linear-gradient(90deg,#f43f5e,#ec4899)", borderRadius: 99, width: `${(quizIdx / quizOrder.length) * 100}%`, transition: "width 0.4s ease" }} />
              </div>
            </div>

            {/* Question */}
            <div style={{ width: "100%", borderRadius: 28, background: quizColor.bg, boxShadow: "0 12px 40px rgba(0,0,0,0.18)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "48px 24px" }}>
              <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 14, fontWeight: 800, marginBottom: 12 }}>이 한자의 훈·음은?</div>
              <div style={{ color: "#fff", fontWeight: 900, fontSize: 110, lineHeight: 1, textShadow: "0 4px 16px rgba(0,0,0,0.2)" }}>{quizChar}</div>
            </div>

            {/* Options */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, width: "100%" }}>
              {options.map((opt) => {
                let bg = "#fff", borderColor = "#e2e8f0", textColor = "#374151";
                if (quizStage === "answered") {
                  if (opt === correctName) { bg = "#10b981"; borderColor = "#10b981"; textColor = "#fff"; }
                  else if (opt === selectedOption) { bg = "#f43f5e"; borderColor = "#f43f5e"; textColor = "#fff"; }
                  else { bg = "#f8fafc"; textColor = "#94a3b8"; borderColor = "#e2e8f0"; }
                }
                return (
                  <button key={opt} onClick={() => handleQuizAnswer(opt)} disabled={quizStage === "answered"}
                    style={{ padding: "16px 12px", borderRadius: 18, background: bg, border: `2px solid ${borderColor}`, color: textColor, fontWeight: 800, fontSize: 14, cursor: quizStage === "question" ? "pointer" : "default", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", transition: "all 0.2s", lineHeight: 1.4 }}>
                    {opt}
                    {quizStage === "answered" && opt === correctName && " ✅"}
                    {quizStage === "answered" && opt === selectedOption && opt !== correctName && " ❌"}
                  </button>
                );
              })}
            </div>

            {/* Feedback */}
            {quizStage === "answered" && (
              <div style={{ width: "100%", borderRadius: 18, padding: 16, background: selectedOption === correctName ? "#ecfdf5" : "#fff1f2", border: `1px solid ${selectedOption === correctName ? "#6ee7b7" : "#fda4af"}` }}>
                <div style={{ fontWeight: 900, fontSize: 14, marginBottom: 6, color: selectedOption === correctName ? "#065f46" : "#9f1239" }}>
                  {selectedOption === correctName ? "🎉 정답!" : `😢 오답... 정답은 "${correctName}"이야!`}
                </div>
                <p style={{ color: "#475569", fontSize: 13, lineHeight: 1.6, margin: 0 }}>{quizData.story}</p>
              </div>
            )}

            {quizStage === "answered" && (
              <button onClick={nextQuiz}
                style={{ width: "100%", padding: "16px", borderRadius: 20, background: "linear-gradient(135deg,#6366f1,#3b82f6)", color: "#fff", fontWeight: 900, fontSize: 17, border: "none", cursor: "pointer", boxShadow: "0 6px 20px rgba(99,102,241,0.4)" }}>
                다음 문제 →
              </button>
            )}
          </div>
        )}

        {/* ── QUIZ DONE ── */}
        {mode === "quiz" && quizDone && (
          <div style={{ paddingTop: 40, display: "flex", flexDirection: "column", alignItems: "center", gap: 24, textAlign: "center" }}>
            <div style={{ fontSize: 64 }}>{score >= 9 ? "🏆" : score >= 7 ? "🥇" : score >= 5 ? "🥈" : "📚"}</div>
            <div>
              <h2 style={{ fontSize: 30, fontWeight: 900, color: "#1e293b", margin: "0 0 6px" }}>퀴즈 완료!</h2>
              <p style={{ color: "#64748b", fontSize: 14, margin: 0 }}>수고했어, 결과를 확인해 봐!</p>
            </div>

            <div style={{ width: "100%", borderRadius: 28, background: "linear-gradient(135deg,#6366f1,#3b82f6)", padding: "32px 24px", boxShadow: "0 12px 40px rgba(99,102,241,0.35)" }}>
              <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 13, fontWeight: 700, marginBottom: 8 }}>최종 점수</div>
              <div style={{ color: "#fff", fontWeight: 900, fontSize: 72, lineHeight: 1 }}>
                {score}<span style={{ fontSize: 32, color: "rgba(255,255,255,0.6)" }}>/{hanjaList.length}</span>
              </div>
              <div style={{ marginTop: 12, color: "#fff", fontWeight: 800, fontSize: 16 }}>
                {score >= 9 ? "완벽해! 한자 마스터! 🔥" : score >= 7 ? "잘했어! 조금만 더! 💪" : score >= 5 ? "절반 넘겼어! 다시 해봐! 📖" : "다시 공부하고 도전해봐! 😤"}
              </div>
            </div>

            <div style={{ width: "100%", background: "#fff", borderRadius: 20, padding: "18px 20px", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", border: "1px solid #e2e8f0" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#94a3b8", fontWeight: 700, marginBottom: 8 }}>
                <span>정답률</span>
                <span>{Math.round((score / hanjaList.length) * 100)}%</span>
              </div>
              <div style={{ width: "100%", height: 12, background: "#f1f5f9", borderRadius: 99, overflow: "hidden" }}>
                <div style={{ height: "100%", background: "linear-gradient(90deg,#10b981,#0d9488)", borderRadius: 99, width: `${(score / hanjaList.length) * 100}%`, transition: "width 1s ease" }} />
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 12, width: "100%" }}>
              <button onClick={startQuiz}
                style={{ width: "100%", padding: "16px", borderRadius: 20, background: "linear-gradient(135deg,#f43f5e,#ec4899)", color: "#fff", fontWeight: 900, fontSize: 17, border: "none", cursor: "pointer", boxShadow: "0 6px 20px rgba(244,63,94,0.4)" }}>
                🎯 다시 도전하기
              </button>
              <button onClick={() => { setMode("study"); setFlipped(false); setCurrentIdx(0); }}
                style={{ width: "100%", padding: "16px", borderRadius: 20, background: "#fff", border: "2px solid #e2e8f0", color: "#475569", fontWeight: 900, fontSize: 17, cursor: "pointer", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
                📖 다시 학습하기
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
