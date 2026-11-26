"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

interface QuestionItem {
  id: string | number;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
  section: string;
}

interface ResultsReviewClientProps {
  testId: string;
  testTitle: string;
  examName: string;
  testSlug?: string;
  score: number;
  maxScore: number;
  accuracy: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  questions: QuestionItem[];
  answers: Record<string | number, number | null | undefined>;
  initialUser?: { id: string; email: string; displayName: string } | null;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  time: string;
}

function renderFormattedMarkdown(text: string) {
  if (!text) return null;

  const lines = text.split("\n");
  const elements: React.ReactNode[] = [];
  let currentList: React.ReactNode[] = [];

  const parseInline = (str: string): React.ReactNode[] => {
    const regex = /(\*\*\*[\s\S]+?\*\*\*|\*\*[\s\S]+?\*\*|\*[\s\S]+?\*|`[\s\S]+?`)/g;
    const parts = str.split(regex);

    return parts.map((part, i) => {
      if (part.startsWith("***") && part.endsWith("***") && part.length >= 6) {
        return (
          <strong key={i} style={{ color: "#1e1b4b" }}>
            <em>{part.slice(3, -3)}</em>
          </strong>
        );
      }
      if (part.startsWith("**") && part.endsWith("**") && part.length >= 4) {
        return (
          <strong key={i} style={{ color: "#1e1b4b" }}>
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith("*") && part.endsWith("*") && part.length >= 2) {
        return <em key={i}>{part.slice(1, -1)}</em>;
      }
      if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
        return (
          <code
            key={i}
            style={{
              background: "#ede9fe",
              color: "#4338ca",
              padding: "1px 5px",
              borderRadius: "4px",
              fontSize: "0.85em",
              fontFamily: "monospace",
            }}
          >
            {part.slice(1, -1)}
          </code>
        );
      }
      return part;
    });
  };

  const flushList = () => {
    if (currentList.length > 0) {
      elements.push(
        <ul
          key={`ul-${elements.length}`}
          style={{
            margin: "6px 0 10px 20px",
            padding: 0,
            lineHeight: "1.6",
          }}
        >
          {currentList}
        </ul>
      );
      currentList = [];
    }
  };

  lines.forEach((line, idx) => {
    const trimmed = line.trim();

    if (!trimmed) {
      flushList();
      return;
    }

    // Bulleted list item
    if (trimmed.startsWith("- ") || trimmed.startsWith("* ") || trimmed.startsWith("• ")) {
      const content = trimmed.replace(/^[-*•]\s+/, "");
      currentList.push(
        <li key={`li-${idx}`} style={{ margin: "3px 0" }}>
          {parseInline(content)}
        </li>
      );
      return;
    }

    // Numbered list item
    const numMatch = trimmed.match(/^(\d+)\.\s+(.*)/);
    if (numMatch) {
      flushList();
      elements.push(
        <div
          key={`num-${idx}`}
          style={{
            display: "flex",
            gap: "6px",
            margin: "4px 0",
            lineHeight: "1.58",
          }}
        >
          <strong style={{ color: "#4338ca" }}>{numMatch[1]}.</strong>
          <div>{parseInline(numMatch[2])}</div>
        </div>
      );
      return;
    }

    flushList();

    // Headers
    if (trimmed.startsWith("### ")) {
      elements.push(
        <h4
          key={`h4-${idx}`}
          style={{
            margin: "12px 0 6px",
            fontSize: "0.98rem",
            fontWeight: 800,
            color: "#1e1b4b",
          }}
        >
          {parseInline(trimmed.slice(4))}
        </h4>
      );
      return;
    }

    if (trimmed.startsWith("## ")) {
      elements.push(
        <h3
          key={`h3-${idx}`}
          style={{
            margin: "14px 0 6px",
            fontSize: "1.05rem",
            fontWeight: 800,
            color: "#1e1b4b",
          }}
        >
          {parseInline(trimmed.slice(3))}
        </h3>
      );
      return;
    }

    // Blockquote
    if (trimmed.startsWith("> ")) {
      elements.push(
        <blockquote
          key={`quote-${idx}`}
          style={{
            margin: "8px 0",
            padding: "6px 12px",
            borderLeft: "3px solid #818cf8",
            background: "#f5f3ff",
            color: "#3730a3",
            borderRadius: "0 6px 6px 0",
            fontSize: "0.9rem",
          }}
        >
          {parseInline(trimmed.slice(2))}
        </blockquote>
      );
      return;
    }

    // Standard paragraph line
    elements.push(
      <p key={`p-${idx}`} style={{ margin: "4px 0", lineHeight: "1.58" }}>
        {parseInline(line)}
      </p>
    );
  });

  flushList();

  return <>{elements}</>;
}

export default function ResultsReviewClient({
  testId,
  testTitle,
  examName,
  testSlug,
  score,
  maxScore,
  accuracy,
  correctCount,
  incorrectCount,
  unansweredCount,
  questions,
  answers,
  initialUser,
}: ResultsReviewClientProps) {
  // Authentication State
  const [currentUser, setCurrentUser] = useState(initialUser ?? null);
  const isLoggedIn = !!currentUser;

  // Question filter state
  const [filterMode, setFilterMode] = useState<"all" | "incorrect" | "correct" | "unanswered">("all");
  const [copyFeedback, setCopyFeedback] = useState(false);
  const [currentOrigin, setCurrentOrigin] = useState("");

  // AI Chat Conversation State per question index
  const [activeChatQIndex, setActiveChatQIndex] = useState<number | null>(null);
  const [chatConversations, setChatConversations] = useState<Record<number, ChatMessage[]>>({});
  const [inputPrompts, setInputPrompts] = useState<Record<number, string>>({});
  const [isSendingChat, setIsSendingChat] = useState<Record<number, boolean>>({});
  const chatScrollRef = useRef<HTMLDivElement>(null);

  // Auth Gate Modal State (for guest users attempting to access AI Doubt Tutor)
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [pendingQIndex, setPendingQIndex] = useState<number | null>(null);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authDisplayName, setAuthDisplayName] = useState("");
  const [authHoneypot, setAuthHoneypot] = useState("");
  const [authLoadedAt] = useState<number>(() => Date.now());
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setCurrentOrigin(window.location.origin);
    }
  }, []);

  // Close modal on Escape key
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && showAuthModal) {
        setShowAuthModal(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showAuthModal]);

  // Compute dynamic test URL using current window origin
  const dynamicBaseUrl = currentOrigin || (typeof window !== "undefined" ? window.location.origin : "");
  const dynamicTestUrl = testSlug
    ? `${dynamicBaseUrl}/tests/${testSlug}`
    : (typeof window !== "undefined" ? window.location.href : "");

  // Generate WhatsApp Share Message
  const shareText = `🎯 Just completed *${testTitle}* (${examName}) on Sarkari Practice!
📊 Score: *${score}/${maxScore}*
⚡ Accuracy: *${accuracy}%* (${correctCount} Correct, ${incorrectCount} Incorrect)
Can you beat my score? Attempt this official mock test here:
${dynamicTestUrl}`;

  const whatsappShareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;

  function handleCopyShare() {
    navigator.clipboard.writeText(shareText);
    setCopyFeedback(true);
    setTimeout(() => setCopyFeedback(false), 3000);
  }

  // Helper to open AI Chat for an authenticated user
  function openAiChatForIndex(qIndex: number) {
    setActiveChatQIndex(qIndex);

    // If chat doesn't have messages yet, seed with initial welcome analysis
    if (!chatConversations[qIndex] || chatConversations[qIndex].length === 0) {
      const q = questions[qIndex];
      const selectedRaw = answers[q.id] !== undefined ? answers[q.id] : answers[String(q.id)];
      const selectedText = selectedRaw !== undefined && selectedRaw !== null && q.options[Number(selectedRaw)]
        ? q.options[Number(selectedRaw)]
        : undefined;
      const correctText = q.options[q.correctIndex] || "Option " + String.fromCharCode(65 + q.correctIndex);
      const isCorrect = selectedRaw !== undefined && Number(selectedRaw) === q.correctIndex;

      let welcomeText = `👋 **Hello ${currentUser?.displayName || "Aspirant"}! I am your AI Doubt Tutor for Question #${qIndex + 1}** (${q.section}).\n\n`;
      if (!selectedText) {
        welcomeText += `You left this question **unanswered**. The correct answer is **${correctText}**.\n\n`;
      } else if (isCorrect) {
        welcomeText += `🎉 **Great job!** You selected **"${selectedText}"**, which is the correct answer!\n\n`;
      } else {
        welcomeText += `You chose **"${selectedText}"**, but the correct answer is **"${correctText}"**.\n\n`;
      }
      welcomeText += `Ask me any doubt regarding this specific question, options, why an option is right/wrong, or ask for a memory trick! (द्विभाषी - हिंदी या English में पूछें)`;

      const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      setChatConversations((prev) => ({
        ...prev,
        [qIndex]: [{ role: "assistant", content: welcomeText, time: now }],
      }));
    }
  }

  // Initialize or Toggle AI Chat for a question
  function handleToggleAiChat(qIndex: number) {
    if (activeChatQIndex === qIndex) {
      setActiveChatQIndex(null);
      return;
    }

    // GUEST USER GATE: If guest tries to access AI Doubt Tutor, prompt for Login/Register
    if (!isLoggedIn) {
      setPendingQIndex(qIndex);
      setAuthError("");
      setShowAuthModal(true);
      return;
    }

    openAiChatForIndex(qIndex);
  }

  // Send a message in AI chat
  async function handleSendChatMessage(qIndex: number, messageToSend?: string) {
    // GUEST USER GATE
    if (!isLoggedIn) {
      setPendingQIndex(qIndex);
      setAuthError("");
      setShowAuthModal(true);
      return;
    }

    const text = (messageToSend || inputPrompts[qIndex] || "").trim();
    if (!text || isSendingChat[qIndex]) return;

    const q = questions[qIndex];
    if (!q) return;

    const selectedRaw = answers[q.id] !== undefined ? answers[q.id] : answers[String(q.id)];
    const selectedText = selectedRaw !== undefined && selectedRaw !== null && q.options[Number(selectedRaw)]
      ? q.options[Number(selectedRaw)]
      : undefined;
    const correctText = q.options[q.correctIndex] || "Option " + String.fromCharCode(65 + q.correctIndex);

    const nowTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const userMsg: ChatMessage = { role: "user", content: text, time: nowTime };

    const currentHistory = chatConversations[qIndex] || [];
    const updatedHistory = [...currentHistory, userMsg];

    setChatConversations((prev) => ({
      ...prev,
      [qIndex]: updatedHistory,
    }));
    setInputPrompts((prev) => ({ ...prev, [qIndex]: "" }));
    setIsSendingChat((prev) => ({ ...prev, [qIndex]: true }));

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: q.prompt,
          options: q.options,
          userSelected: selectedText,
          correctAnswer: correctText,
          explanation: q.explanation,
          exam: examName,
          subject: q.section,
          chatHistory: updatedHistory.map((m) => ({ role: m.role, content: m.content })),
          userMessage: text,
        }),
      });

      const data = await res.json();
      const aiReplyTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

      // Handle unauthenticated session or expired token from backend
      if (res.status === 401 || data.requireLogin) {
        setCurrentUser(null);
        setPendingQIndex(qIndex);
        setAuthError("Your session requires login. Please sign in to continue using AI Tutor.");
        setShowAuthModal(true);
        return;
      }

      if (data.success && data.reply) {
        setChatConversations((prev) => ({
          ...prev,
          [qIndex]: [...(prev[qIndex] || updatedHistory), { role: "assistant", content: data.reply, time: aiReplyTime }],
        }));
      } else {
        setChatConversations((prev) => ({
          ...prev,
          [qIndex]: [
            ...(prev[qIndex] || updatedHistory),
            {
              role: "assistant",
              content: data.error || "⚠️ Could not connect to AI Tutor. Please check your network or try again.",
              time: aiReplyTime,
            },
          ],
        }));
      }
    } catch {
      const errTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      setChatConversations((prev) => ({
        ...prev,
        [qIndex]: [
          ...(prev[qIndex] || updatedHistory),
          { role: "assistant", content: "⚠️ Network connection error. Please try again.", time: errTime },
        ],
      }));
    } finally {
      setIsSendingChat((prev) => ({ ...prev, [qIndex]: false }));
    }
  }

  // Handle Inline Auth Submission inside the Modal
  async function handleModalAuthSubmit(e: React.FormEvent) {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError("");

    try {
      const endpoint = authMode === "login" ? "/api/auth/login" : "/api/auth/register";
      const payload =
        authMode === "login"
          ? { email: authEmail.trim(), password: authPassword }
          : {
              email: authEmail.trim(),
              password: authPassword,
              displayName: authDisplayName.trim() || "Student Aspirant",
              hp_website: authHoneypot,
              clientTimestamp: authLoadedAt,
            };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || data.error) {
        setAuthError(data.error || "Authentication failed. Please verify credentials.");
        setAuthLoading(false);
        return;
      }

      // Successfully authenticated!
      setCurrentUser(data.user);
      setShowAuthModal(false);
      setAuthEmail("");
      setAuthPassword("");
      setAuthDisplayName("");

      // Immediately open AI Tutor for the question the user intended to access
      if (pendingQIndex !== null) {
        openAiChatForIndex(pendingQIndex);
        setPendingQIndex(null);
      }
    } catch {
      setAuthError("Network connection error. Please try again.");
    } finally {
      setAuthLoading(false);
    }
  }

  // Auto-scroll chat container to bottom when new messages arrive
  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [chatConversations, activeChatQIndex]);

  // Compute filtered questions
  const filteredQuestions = questions.filter((q, index) => {
    const rawAns = answers[q.id] !== undefined ? answers[q.id] : answers[String(q.id)];
    const hasAnswered = rawAns !== undefined && rawAns !== null;
    const isCorrect = hasAnswered && Number(rawAns) === q.correctIndex;

    if (filterMode === "correct") return isCorrect;
    if (filterMode === "incorrect") return hasAnswered && !isCorrect;
    if (filterMode === "unanswered") return !hasAnswered;
    return true;
  });

  const fullLoginUrl = `/login?redirect=${encodeURIComponent(
    typeof window !== "undefined" ? window.location.pathname + window.location.search : `/results/${testId}`
  )}`;

  return (
    <div>
      {/* 1. VIRAL WHATSAPP SCORE SHARE BANNER */}
      <div
        style={{
          background: "linear-gradient(135deg, #0f2c1d 0%, #15803d 100%)",
          color: "#ffffff",
          borderRadius: "14px",
          padding: "24px 28px",
          margin: "0 0 32px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "18px",
          boxShadow: "0 10px 25px -5px rgba(22, 101, 52, 0.3)",
          border: "1px solid rgba(74, 222, 128, 0.3)",
        }}
      >
        <div style={{ maxWidth: "560px" }}>
          <span
            style={{
              display: "inline-block",
              background: "rgba(255, 255, 255, 0.18)",
              padding: "4px 10px",
              borderRadius: "20px",
              fontSize: "0.78rem",
              fontWeight: 700,
              letterSpacing: "0.6px",
              marginBottom: "8px",
              textTransform: "uppercase",
            }}
          >
            🏆 Challenge Your Study Group
          </span>
          <h2 style={{ fontSize: "1.35rem", fontWeight: 800, margin: "0 0 6px", color: "#ffffff" }}>
            Share your {score}/{maxScore} score &amp; AIR Rank on WhatsApp!
          </h2>
          <p style={{ margin: 0, fontSize: "0.92rem", color: "#dcfce7", lineHeight: 1.5 }}>
            Invite friends to beat your accuracy ({accuracy}%) in {examName}. Practice together and stay accountable.
          </p>
        </div>

        <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
          <a
            href={whatsappShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "#25D366",
              color: "#ffffff",
              padding: "12px 22px",
              borderRadius: "10px",
              fontWeight: 800,
              fontSize: "0.95rem",
              textDecoration: "none",
              boxShadow: "0 4px 12px rgba(37, 211, 102, 0.4)",
              transition: "transform 0.15s ease",
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.007c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86.173.086.275.072.376-.044.101-.116.433-.506.549-.68.116-.173.231-.145.39-.086s1.011.477 1.184.564.289.13.332.203c.043.072.043.419-.101.824z" />
            </svg>
            <span>Share on WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={handleCopyShare}
            style={{
              background: "rgba(255, 255, 255, 0.15)",
              color: "#ffffff",
              border: "1px solid rgba(255, 255, 255, 0.3)",
              padding: "12px 18px",
              borderRadius: "10px",
              fontWeight: 700,
              fontSize: "0.9rem",
              cursor: "pointer",
            }}
          >
            {copyFeedback ? "✓ Link Copied!" : "📋 Copy Link"}
          </button>
        </div>
      </div>

      {/* 2. QUESTION FILTER TABS */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "14px",
          marginBottom: "20px",
          borderBottom: "1px solid #e2e8f0",
          paddingBottom: "14px",
        }}
      >
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          <button
            type="button"
            onClick={() => setFilterMode("all")}
            style={{
              padding: "7px 16px",
              borderRadius: "20px",
              fontSize: "0.86rem",
              fontWeight: 700,
              border: filterMode === "all" ? "1px solid #0f172a" : "1px solid #cbd5e1",
              background: filterMode === "all" ? "#0f172a" : "#ffffff",
              color: filterMode === "all" ? "#ffffff" : "#475569",
              cursor: "pointer",
            }}
          >
            All Questions ({questions.length})
          </button>

          <button
            type="button"
            onClick={() => setFilterMode("incorrect")}
            style={{
              padding: "7px 16px",
              borderRadius: "20px",
              fontSize: "0.86rem",
              fontWeight: 700,
              border: filterMode === "incorrect" ? "1px solid #dc2626" : "1px solid #fecaca",
              background: filterMode === "incorrect" ? "#dc2626" : "#fef2f2",
              color: filterMode === "incorrect" ? "#ffffff" : "#b91c1c",
              cursor: "pointer",
            }}
          >
            × Incorrect ({incorrectCount})
          </button>

          <button
            type="button"
            onClick={() => setFilterMode("correct")}
            style={{
              padding: "7px 16px",
              borderRadius: "20px",
              fontSize: "0.86rem",
              fontWeight: 700,
              border: filterMode === "correct" ? "1px solid #16a34a" : "1px solid #bbf7d0",
              background: filterMode === "correct" ? "#16a34a" : "#f0fdf4",
              color: filterMode === "correct" ? "#ffffff" : "#15803d",
              cursor: "pointer",
            }}
          >
            ✓ Correct ({correctCount})
          </button>

          <button
            type="button"
            onClick={() => setFilterMode("unanswered")}
            style={{
              padding: "7px 16px",
              borderRadius: "20px",
              fontSize: "0.86rem",
              fontWeight: 700,
              border: filterMode === "unanswered" ? "1px solid #64748b" : "1px solid #e2e8f0",
              background: filterMode === "unanswered" ? "#64748b" : "#f8fafc",
              color: filterMode === "unanswered" ? "#ffffff" : "#64748b",
              cursor: "pointer",
            }}
          >
            — Unanswered ({unansweredCount})
          </button>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.85rem", color: "#64748b" }}>
          <span>AI Tutor:</span>
          {isLoggedIn ? (
            <span style={{ color: "#059669", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: "4px" }}>
              <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#10b981", display: "inline-block" }} />
              Active ({currentUser?.displayName})
            </span>
          ) : (
            <span style={{ color: "#d97706", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: "4px" }}>
              🔒 Free Sign-in Required
            </span>
          )}
        </div>
      </div>

      {/* 3. QUESTION LIST REVIEW */}
      <section className="results-review">
        {filteredQuestions.length === 0 && (
          <div style={{ padding: "40px 20px", textAlign: "center", color: "#64748b" }}>
            <p style={{ fontSize: "1.05rem" }}>No questions match this filter.</p>
            <button
              type="button"
              onClick={() => setFilterMode("all")}
              style={{
                marginTop: "8px",
                background: "#0f172a",
                color: "#ffffff",
                padding: "8px 16px",
                borderRadius: "6px",
                border: "none",
                cursor: "pointer",
                fontWeight: 600,
              }}
            >
              Show all questions
            </button>
          </div>
        )}

        {filteredQuestions.map((question) => {
          const originalIndex = questions.findIndex((q) => q.id === question.id);
          const rawAns = answers[question.id] !== undefined ? answers[question.id] : answers[String(question.id)];
          const hasAnswered = rawAns !== undefined && rawAns !== null;
          const isCorrect = hasAnswered && Number(rawAns) === question.correctIndex;
          const isChatOpen = activeChatQIndex === originalIndex;

          return (
            <article
              key={question.id}
              className={`review-card ${!hasAnswered ? "unanswered" : isCorrect ? "correct" : "wrong"}`}
              style={{ position: "relative" }}
            >
              <span className="review-status">
                {!hasAnswered ? "—" : isCorrect ? "✓" : "×"}
              </span>

              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "8px" }}>
                  <small style={{ color: "#64748b", fontWeight: 700 }}>
                    {question.section} · Question {originalIndex + 1}
                  </small>

                  {/* ASK AI CHAT BUTTON */}
                  {isChatOpen ? (
                    <button
                      type="button"
                      onClick={() => handleToggleAiChat(originalIndex)}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        background: "#312e81",
                        color: "#ffffff",
                        border: "1px solid #4338ca",
                        padding: "6px 14px",
                        borderRadius: "16px",
                        fontSize: "0.82rem",
                        fontWeight: 700,
                        cursor: "pointer",
                        boxShadow: "0 2px 8px rgba(67, 56, 202, 0.3)",
                        transition: "all 0.15s ease",
                      }}
                    >
                      <span>✕ Close AI Tutor</span>
                    </button>
                  ) : (
                    <div style={{ position: "relative", display: "inline-flex", alignItems: "center" }} className="ai-chat-btn-wrapper">
                      <button
                        type="button"
                        onClick={() => handleToggleAiChat(originalIndex)}
                        aria-label={isLoggedIn ? "Ask AI Doubt Tutor" : "🔒 Sign in to Ask AI Doubt Tutor"}
                        title={isLoggedIn ? "Ask AI Doubt Tutor" : "Sign in to unlock AI Bilingual Doubt Tutor"}
                        className="ai-chat-icon-btn"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          background: isLoggedIn
                            ? "linear-gradient(135deg, #4f46e5 0%, #4338ca 100%)"
                            : "linear-gradient(135deg, #0f766e 0%, #064e3b 100%)",
                          color: "#ffffff",
                          border: isLoggedIn ? "1.5px solid #a5b4fc" : "1.5px solid #34d399",
                          cursor: "pointer",
                          boxShadow: "0 4px 10px rgba(15, 118, 110, 0.25)",
                          transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                          padding: 0,
                          position: "relative",
                        }}
                      >
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                          <circle cx="9" cy="10" r="1" fill="currentColor" />
                          <circle cx="12" cy="10" r="1" fill="currentColor" />
                          <circle cx="15" cy="10" r="1" fill="currentColor" />
                        </svg>

                        {/* Lock indicator for guests */}
                        {!isLoggedIn && (
                          <span
                            style={{
                              position: "absolute",
                              top: "-3px",
                              right: "-3px",
                              background: "#f59e0b",
                              color: "#fff",
                              borderRadius: "50%",
                              width: "14px",
                              height: "14px",
                              fontSize: "9px",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontWeight: 900,
                              boxShadow: "0 1px 3px rgba(0,0,0,0.3)",
                            }}
                          >
                            🔒
                          </span>
                        )}
                      </button>
                      <span className="ai-chat-hover-label">
                        {isLoggedIn ? "Ask AI Doubt Tutor" : "🔒 Sign in to Ask AI Doubt Tutor"}
                      </span>
                    </div>
                  )}
                </div>

                <h3 style={{ margin: "8px 0 10px", fontSize: "1.05rem", lineHeight: 1.45 }}>{question.prompt}</h3>

                <p style={{ margin: "0 0 12px", fontSize: "0.88rem" }}>
                  {!hasAnswered ? (
                    <span style={{ color: "#778782" }}>Not answered</span>
                  ) : (
                    <span>
                      Your answer:{" "}
                      <strong style={{ color: isCorrect ? "#19693b" : "#c03a1b" }}>
                        {question.options[Number(rawAns)] || `Option ${String.fromCharCode(65 + Number(rawAns))}`}
                      </strong>
                    </span>
                  )}
                  {!isCorrect && (
                    <span style={{ display: "block", marginTop: "4px", color: "#19693b" }}>
                      Correct answer: <strong>{question.options[question.correctIndex]}</strong>
                    </span>
                  )}
                </p>

                {/* 1. STANDARD EXPLANATION: Disappears when AI Chat is Open */}
                {!isChatOpen && question.explanation && (
                  <div
                    style={{
                      background: "#f8fafc",
                      border: "1px solid #e2e8f0",
                      borderRadius: "8px",
                      padding: "10px 14px",
                      marginTop: "10px",
                      fontSize: "0.88rem",
                      color: "#334155",
                      lineHeight: "1.55",
                    }}
                  >
                    <strong>Explanation:</strong> {question.explanation}
                  </div>
                )}

                {/* 2. INTERACTIVE AI CHAT CONVERSATION SCREEN: Replaces explanation area */}
                {isChatOpen && (
                  <div
                    style={{
                      marginTop: "14px",
                      background: "#ffffff",
                      border: "1.5px solid #6366f1",
                      borderRadius: "14px",
                      overflow: "hidden",
                      boxShadow: "0 8px 24px -4px rgba(99, 102, 241, 0.2)",
                      transition: "all 0.2s ease",
                    }}
                  >
                    {/* Chat Header */}
                    <div
                      style={{
                        background: "linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)",
                        color: "#ffffff",
                        padding: "12px 16px",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <span style={{ fontSize: "1.3rem" }}>🤖</span>
                        <div>
                          <strong style={{ fontSize: "0.92rem", display: "block" }}>
                            AI Bilingual Doubt Tutor · Question #{originalIndex + 1}
                          </strong>
                          <small style={{ color: "#a5b4fc", fontSize: "0.75rem" }}>
                            Powered by Sarkari Practice Doubt Engine
                          </small>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleToggleAiChat(originalIndex)}
                        style={{
                          background: "rgba(255, 255, 255, 0.15)",
                          border: "none",
                          color: "#ffffff",
                          width: "28px",
                          height: "28px",
                          borderRadius: "50%",
                          cursor: "pointer",
                          display: "grid",
                          placeItems: "center",
                          fontSize: "0.9rem",
                        }}
                      >
                        ✕
                      </button>
                    </div>

                    {/* Quick Smart Action Prompts */}
                    <div
                      style={{
                        padding: "8px 14px",
                        background: "#f5f3ff",
                        borderBottom: "1px solid #e0e7ff",
                        display: "flex",
                        gap: "8px",
                        overflowX: "auto",
                        whiteSpace: "nowrap",
                      }}
                    >
                      <span style={{ fontSize: "0.76rem", fontWeight: 700, color: "#4f46e5", alignSelf: "center" }}>
                        Quick Doubt:
                      </span>
                      {!isCorrect && hasAnswered && (
                        <button
                          type="button"
                          onClick={() =>
                            handleSendChatMessage(
                              originalIndex,
                              "Why is my selected choice wrong? Explain the trap simply."
                            )
                          }
                          disabled={isSendingChat[originalIndex]}
                          style={{
                            background: "#ffffff",
                            border: "1px solid #c7d2fe",
                            color: "#4338ca",
                            borderRadius: "14px",
                            padding: "3px 10px",
                            fontSize: "0.76rem",
                            cursor: "pointer",
                            fontWeight: 600,
                          }}
                        >
                          ⚠️ Why is my choice wrong?
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          handleSendChatMessage(
                            originalIndex,
                            "Explain this question and why the correct answer is right completely in Hindi."
                          )
                        }
                        disabled={isSendingChat[originalIndex]}
                        style={{
                          background: "#ffffff",
                          border: "1px solid #c7d2fe",
                          color: "#4338ca",
                          borderRadius: "14px",
                          padding: "3px 10px",
                          fontSize: "0.76rem",
                          cursor: "pointer",
                          fontWeight: 600,
                        }}
                      >
                        🇮🇳 Explain in Hindi
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleSendChatMessage(
                            originalIndex,
                            "Give me a short memory trick or mnemonic to remember this concept permanently."
                          )
                        }
                        disabled={isSendingChat[originalIndex]}
                        style={{
                          background: "#ffffff",
                          border: "1px solid #c7d2fe",
                          color: "#4338ca",
                          borderRadius: "14px",
                          padding: "3px 10px",
                          fontSize: "0.76rem",
                          cursor: "pointer",
                          fontWeight: 600,
                        }}
                      >
                        💡 Memory Trick
                      </button>
                    </div>

                    {/* Chat Messages Body */}
                    <div
                      ref={chatScrollRef}
                      style={{
                        padding: "16px",
                        maxHeight: "340px",
                        overflowY: "auto",
                        display: "flex",
                        flexDirection: "column",
                        gap: "14px",
                        background: "#fafafa",
                      }}
                    >
                      {(chatConversations[originalIndex] || []).map((msg, mIdx) => {
                        const isAssistant = msg.role === "assistant";
                        return (
                          <div
                            key={mIdx}
                            style={{
                              alignSelf: isAssistant ? "flex-start" : "flex-end",
                              maxWidth: "88%",
                              display: "flex",
                              flexDirection: "column",
                              alignItems: isAssistant ? "flex-start" : "flex-end",
                            }}
                          >
                            <div
                              style={{
                                background: isAssistant ? "#ffffff" : "#4338ca",
                                color: isAssistant ? "#1e293b" : "#ffffff",
                                padding: "12px 16px",
                                borderRadius: isAssistant ? "14px 14px 14px 2px" : "14px 14px 2px 14px",
                                border: isAssistant ? "1px solid #e2e8f0" : "none",
                                boxShadow: "0 2px 6px rgba(0,0,0,0.06)",
                                fontSize: "0.9rem",
                                lineHeight: "1.55",
                              }}
                            >
                              {isAssistant ? renderFormattedMarkdown(msg.content) : msg.content}
                            </div>
                            <span style={{ fontSize: "0.68rem", color: "#94a3b8", marginTop: "3px", padding: "0 4px" }}>
                              {msg.time}
                            </span>
                          </div>
                        );
                      })}

                      {isSendingChat[originalIndex] && (
                        <div
                          style={{
                            alignSelf: "flex-start",
                            background: "#ffffff",
                            padding: "10px 16px",
                            borderRadius: "14px 14px 14px 2px",
                            border: "1px solid #e2e8f0",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "8px",
                            color: "#4f46e5",
                            fontSize: "0.85rem",
                            fontWeight: 600,
                          }}
                        >
                          <span
                            style={{
                              display: "inline-block",
                              width: "12px",
                              height: "12px",
                              border: "2px solid #4f46e5",
                              borderTopColor: "transparent",
                              borderRadius: "50%",
                              animation: "spin 0.8s linear infinite",
                            }}
                          />
                          <span>AI Tutor is thinking...</span>
                        </div>
                      )}
                    </div>

                    {/* Chat Input Box */}
                    <div
                      style={{
                        padding: "12px 14px",
                        background: "#ffffff",
                        borderTop: "1px solid #e2e8f0",
                        display: "flex",
                        gap: "8px",
                      }}
                    >
                      <input
                        type="text"
                        value={inputPrompts[originalIndex] || ""}
                        onChange={(e) =>
                          setInputPrompts((prev) => ({
                            ...prev,
                            [originalIndex]: e.target.value,
                          }))
                        }
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault();
                            handleSendChatMessage(originalIndex);
                          }
                        }}
                        placeholder={`Ask a doubt regarding Question #${originalIndex + 1}...`}
                        disabled={isSendingChat[originalIndex]}
                        style={{
                          flex: 1,
                          padding: "10px 14px",
                          borderRadius: "8px",
                          border: "1px solid #cbd5e1",
                          fontSize: "0.9rem",
                          outline: "none",
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => handleSendChatMessage(originalIndex)}
                        disabled={isSendingChat[originalIndex] || !((inputPrompts[originalIndex] || "").trim())}
                        style={{
                          background: (inputPrompts[originalIndex] || "").trim() ? "#4338ca" : "#cbd5e1",
                          color: "#ffffff",
                          border: "none",
                          padding: "0 18px",
                          borderRadius: "8px",
                          fontWeight: 700,
                          fontSize: "0.88rem",
                          cursor: (inputPrompts[originalIndex] || "").trim() ? "pointer" : "default",
                          transition: "background 0.15s ease",
                        }}
                      >
                        Ask
                      </button>
                    </div>

                    <div style={{ padding: "4px 14px 8px", background: "#ffffff", textAlign: "right" }}>
                      <small style={{ fontSize: "0.7rem", color: "#94a3b8" }}>
                        🔒 AI Tutor is strictly guarded to answer doubts related to this question and its syllabus concept only.
                      </small>
                    </div>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </section>

      {/* 4. SMART AUTHENTICATION GATE MODAL FOR GUEST USERS */}
      {showAuthModal && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setShowAuthModal(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(15, 23, 42, 0.75)",
            backdropFilter: "blur(6px)",
            WebkitBackdropFilter: "blur(6px)",
            zIndex: 99999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "16px",
            animation: "fadeIn 0.2s ease-out",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#ffffff",
              borderRadius: "18px",
              maxWidth: "460px",
              width: "100%",
              overflow: "hidden",
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.4)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              position: "relative",
            }}
          >
            {/* Modal Header */}
            <div
              style={{
                background: "linear-gradient(135deg, #091e2b 0%, #0f3d3e 60%, #064e3b 100%)",
                color: "#ffffff",
                padding: "24px 24px 20px",
                position: "relative",
              }}
            >
              <button
                type="button"
                onClick={() => setShowAuthModal(false)}
                aria-label="Close"
                style={{
                  position: "absolute",
                  top: "16px",
                  right: "16px",
                  background: "rgba(255, 255, 255, 0.15)",
                  border: "none",
                  color: "#ffffff",
                  width: "28px",
                  height: "28px",
                  borderRadius: "50%",
                  cursor: "pointer",
                  display: "grid",
                  placeItems: "center",
                  fontSize: "14px",
                }}
              >
                ✕
              </button>

              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  background: "rgba(16, 185, 129, 0.2)",
                  border: "1px solid rgba(16, 185, 129, 0.4)",
                  color: "#34d399",
                  fontSize: "11px",
                  fontWeight: 800,
                  padding: "3px 10px",
                  borderRadius: "999px",
                  letterSpacing: "0.5px",
                  marginBottom: "10px",
                }}
              >
                <span>🤖 AI BILINGUAL DOUBT TUTOR</span>
              </div>

              <h2 style={{ fontSize: "1.25rem", fontWeight: 800, margin: "0 0 6px", color: "#ffffff" }}>
                {authMode === "login" ? "Sign In to Unlock AI Tutor" : "Create Free Account for AI Tutor"}
              </h2>

              <p style={{ margin: 0, fontSize: "0.86rem", color: "#cbd5e1", lineHeight: 1.5 }}>
                {pendingQIndex !== null
                  ? `Get instant bilingual clarification, trap elimination, and memory tricks for Question #${pendingQIndex + 1}.`
                  : "Get instant step-by-step doubt resolution in Hindi & English from your personal AI Coach."}
              </p>

              {/* Feature Highlights Pills */}
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "14px" }}>
                <span style={{ background: "rgba(255,255,255,0.12)", color: "#f1f5f9", fontSize: "11px", padding: "3px 8px", borderRadius: "6px", fontWeight: 600 }}>
                  🇮🇳 हिंदी &amp; English
                </span>
                <span style={{ background: "rgba(255,255,255,0.12)", color: "#f1f5f9", fontSize: "11px", padding: "3px 8px", borderRadius: "6px", fontWeight: 600 }}>
                  ⚡ Instant Explanations
                </span>
                <span style={{ background: "rgba(255,255,255,0.12)", color: "#f1f5f9", fontSize: "11px", padding: "3px 8px", borderRadius: "6px", fontWeight: 600 }}>
                  🎯 Trap Analysis
                </span>
              </div>
            </div>

            {/* Modal Body: Tabs & Form */}
            <div style={{ padding: "20px 24px" }}>
              {/* Tab Selector */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  background: "#f1f5f9",
                  padding: "4px",
                  borderRadius: "10px",
                  marginBottom: "18px",
                }}
              >
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode("login");
                    setAuthError("");
                  }}
                  style={{
                    border: "none",
                    background: authMode === "login" ? "#ffffff" : "transparent",
                    color: authMode === "login" ? "#0f172a" : "#64748b",
                    fontWeight: 700,
                    fontSize: "0.85rem",
                    padding: "8px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    boxShadow: authMode === "login" ? "0 1px 3px rgba(0,0,0,0.1)" : "none",
                    transition: "all 0.15s ease",
                  }}
                >
                  🔑 Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode("register");
                    setAuthError("");
                  }}
                  style={{
                    border: "none",
                    background: authMode === "register" ? "#ffffff" : "transparent",
                    color: authMode === "register" ? "#0f172a" : "#64748b",
                    fontWeight: 700,
                    fontSize: "0.85rem",
                    padding: "8px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    boxShadow: authMode === "register" ? "0 1px 3px rgba(0,0,0,0.1)" : "none",
                    transition: "all 0.15s ease",
                  }}
                >
                  ✨ Register Free
                </button>
              </div>

              {authError && (
                <div
                  style={{
                    background: "#fef2f2",
                    border: "1px solid #fecaca",
                    color: "#b91c1c",
                    padding: "10px 14px",
                    borderRadius: "8px",
                    fontSize: "0.84rem",
                    marginBottom: "14px",
                    lineHeight: 1.45,
                  }}
                >
                  ⚠️ {authError}
                </div>
              )}

              <form onSubmit={handleModalAuthSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {authMode === "register" && (
                  <div
                    style={{
                      position: "absolute",
                      left: "-9999px",
                      opacity: 0,
                      height: 0,
                      width: 0,
                      overflow: "hidden",
                      pointerEvents: "none",
                    }}
                    aria-hidden="true"
                    tabIndex={-1}
                  >
                    <label htmlFor="modal_hp_website">Leave this field blank</label>
                    <input
                      id="modal_hp_website"
                      type="text"
                      name="hp_website"
                      value={authHoneypot}
                      onChange={(e) => setAuthHoneypot(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>
                )}
                {authMode === "register" && (
                  <div>
                    <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 700, color: "#334155", marginBottom: "4px" }}>
                      Your Full Name
                    </label>
                    <input
                      type="text"
                      value={authDisplayName}
                      onChange={(e) => setAuthDisplayName(e.target.value)}
                      placeholder="e.g. Rahul Sharma"
                      required
                      style={{
                        width: "100%",
                        padding: "10px 12px",
                        border: "1px solid #cbd5e1",
                        borderRadius: "8px",
                        fontSize: "0.9rem",
                        outline: "none",
                        boxSizing: "border-box",
                      }}
                    />
                  </div>
                )}

                <div>
                  <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 700, color: "#334155", marginBottom: "4px" }}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    style={{
                      width: "100%",
                      padding: "10px 12px",
                      border: "1px solid #cbd5e1",
                      borderRadius: "8px",
                      fontSize: "0.9rem",
                      outline: "none",
                      boxSizing: "border-box",
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 700, color: "#334155", marginBottom: "4px" }}>
                    Password {authMode === "register" ? "(min. 8 characters)" : ""}
                  </label>
                  <input
                    type="password"
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                    placeholder={authMode === "register" ? "At least 8 characters" : "••••••••"}
                    minLength={authMode === "register" ? 8 : undefined}
                    autoComplete={authMode === "register" ? "new-password" : "current-password"}
                    required
                    style={{
                      width: "100%",
                      padding: "10px 12px",
                      border: "1px solid #cbd5e1",
                      borderRadius: "8px",
                      fontSize: "0.9rem",
                      outline: "none",
                      boxSizing: "border-box",
                    }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={authLoading}
                  style={{
                    background: "linear-gradient(135deg, #0f766e 0%, #047857 100%)",
                    color: "#ffffff",
                    border: "none",
                    padding: "12px",
                    borderRadius: "10px",
                    fontWeight: 800,
                    fontSize: "0.92rem",
                    cursor: authLoading ? "default" : "pointer",
                    boxShadow: "0 4px 12px rgba(15, 118, 110, 0.35)",
                    marginTop: "6px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                  }}
                >
                  {authLoading ? (
                    <span>Verifying...</span>
                  ) : authMode === "login" ? (
                    <span>⚡ Sign In &amp; Launch AI Tutor →</span>
                  ) : (
                    <span>✨ Register &amp; Launch AI Tutor →</span>
                  )}
                </button>
              </form>

              {/* Alternative Link / Dismiss */}
              <div
                style={{
                  marginTop: "16px",
                  paddingTop: "14px",
                  borderTop: "1px solid #f1f5f9",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  fontSize: "0.78rem",
                }}
              >
                <Link
                  href={fullLoginUrl}
                  style={{ color: "#0f766e", fontWeight: 700, textDecoration: "none" }}
                >
                  Open full login page ↗
                </Link>

                <button
                  type="button"
                  onClick={() => setShowAuthModal(false)}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "#94a3b8",
                    cursor: "pointer",
                    fontWeight: 600,
                    padding: "4px 8px",
                  }}
                >
                  Continue without AI
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .ai-chat-btn-wrapper {
          position: relative;
          display: inline-flex;
          align-items: center;
        }
        .ai-chat-icon-btn:hover {
          transform: scale(1.08);
          box-shadow: 0 6px 16px rgba(67, 56, 202, 0.35) !important;
        }
        .ai-chat-hover-label {
          visibility: hidden;
          opacity: 0;
          position: absolute;
          bottom: calc(100% + 8px);
          right: 0;
          white-space: nowrap;
          background: #1e1b4b;
          color: #ffffff;
          font-size: 0.74rem;
          font-weight: 700;
          padding: 5px 10px;
          border-radius: 6px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.18);
          pointer-events: none;
          transition: opacity 0.2s ease, transform 0.2s ease;
          transform: translateY(4px);
          z-index: 100;
        }
        .ai-chat-btn-wrapper:hover .ai-chat-hover-label {
          visibility: visible;
          opacity: 1;
          transform: translateY(0);
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}
