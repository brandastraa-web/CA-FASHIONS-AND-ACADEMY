"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

type Costume = {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
};

type Message = {
  id: number;
  role: "bot" | "user";
  text: string;
  costume?: Costume[];
};

const CONTACT = {
  phone: "+91 96323 17342",
  phoneHref: "tel:+919632317342",
  whatsapp: "https://wa.me/919632317342",
  email: "info@cafashionacademy.com",
  emailHref: "mailto:info@cafashionacademy.com",
  location: "CA Fashions & Academy, Kadarenahalli, Banashankari, Bengaluru",
  locationHref: "https://share.google/BhtT6hXlOFOD8Xobx",
};

// Quick suggestion chips shown when the panel opens
const SUGGESTIONS = [
  "How to book?",
  "Show costumes",
  "Bridal collection",
  "Makeup classes",
  "Contact & hours",
];

const CATEGORY_KEYWORDS: Record<string, string[]> = {
  bridal: ["bridal", "wedding", "bride", "dulhan", "saree"],
  party: ["party", "cocktail", "evening", "glam"],
  traditional: ["traditional", "ethnic", "indian", "lehenga", "suit"],
  festival: ["festival", "diwali", "navratri", "durga"],
  western: ["western", "gown", "dress", "modern"],
  casual: ["casual", "everyday", "daily"],
};

function matchCategory(text: string): string | null {
  const lower = text.toLowerCase();
  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    if (keywords.some((k) => lower.includes(k))) return category;
  }
  return null;
}

function getBotReply(raw: string, costumes: Costume[]): { text: string; costume?: Costume[] } {
  const text = raw.toLowerCase().trim();

  // Greeting
  if (
    /^(hi|hello|hey|namaste|hola|good (morning|afternoon|evening))\b/.test(text) ||
    text === "hi" ||
    text === "hello"
  ) {
    return {
      text: "Hello! ✨ Welcome to CA Fashion & Academy. I can help you with costume rentals, our courses, booking, and more. What are you looking for today?",
    };
  }

  // Booking
  if (
    text.includes("book") ||
    text.includes("order") ||
    text.includes("reserve") ||
    text.includes("rent") ||
    text.includes("appointment")
  ) {
    return {
      text: "Booking is easy! 🎀 Browse the Collection, pick a piece you love, and tap “Book Now”. For a quick start, here’s where to go:\n\n1. Browse → /collection\n2. Select a costume → tap “Book Now”\n3. Fill in your details & pay securely via Razorpay\n\nNeed a specific costume? Type its name and I’ll find it for you.",
    };
  }

  // Pricing
  if (
    text.includes("price") ||
    text.includes("cost") ||
    text.includes("rate") ||
    text.includes("charge") ||
    text.includes("how much") ||
    text.includes("₹")
  ) {
    return {
      text: "Prices start at ₹500/day and vary by costume & occasion. 💰 Type a category (e.g. “bridal” or “party”) and I’ll show you available pieces with their daily rates.",
    };
  }

  // Courses
  if (
    text.includes("course") ||
    text.includes("class") ||
    text.includes("academy") ||
    text.includes("learn") ||
    text.includes("training") ||
    text.includes("makeup") ||
    text.includes("nail") ||
    text.includes("fashion designing")
  ) {
    return {
      text: "We offer professional beauty & fashion courses at the atelier: 💄\n\n• Makeup Artistry Classes\n• Nail Art Classes\n• Fashion Designing\n\nExplore them here: /services",
    };
  }

  // Contact / hours / location
  if (
    text.includes("contact") ||
    text.includes("phone") ||
    text.includes("call") ||
    text.includes("number") ||
    text.includes("email") ||
    text.includes("reach")
  ) {
    return {
      text: "You can reach us anytime:\n\n📞 Call: " + CONTACT.phone + "\n✉️ Email: " + CONTACT.email + "\n💬 WhatsApp: " + CONTACT.whatsapp + "\n\nWe'd love to hear from you!",
    };
  }

  if (text.includes("hour") || text.includes("timing") || text.includes("open") || text.includes("close")) {
    return {
      text: "Our business hours are: 🕐\n\n• Monday – Friday: 10:00 AM – 8:00 PM\n• Saturday: 10:00 AM – 9:00 PM\n• Sunday: 11:00 AM – 6:00 PM",
    };
  }

  if (text.includes("location") || text.includes("address") || text.includes("where") || text.includes("map")) {
    return {
      text: "Our atelier is located in " + CONTACT.location + ". 📍\n\nFind us on Google Maps: " + CONTACT.locationHref,
    };
  }

  // Category-based costume recommendation
  const category = matchCategory(text);
  if (category) {
    const matched = costumes.filter((c) => c.category.toLowerCase() === category);
    if (matched.length > 0) {
      return {
        text: "Here are some " + category + " pieces from our collection: ✨",
        costume: matched.slice(0, 3),
      };
    }
    return {
      text: "I couldn't find any pieces in the “" + category + "” category right now, but check the full collection here: /collection",
    };
  }

  // Show all costumes
  if (text.includes("show") || text.includes("costume") || text.includes("collection") || text.includes("all")) {
    if (costumes.length === 0) {
      return { text: "Our collection is being updated right now. Please check back soon or visit /collection." };
    }
    return {
      text: "Here's a taste of our curated collection: ✨",
      costume: costumes.slice(0, 3),
    };
  }

  // Thanks
  if (text.includes("thank") || text.includes("thanks")) {
    return { text: "You're most welcome! 🥂 If you need anything else, I'm here to help." };
  }

  // Fallback
  return {
    text: "I'm happy to help! Try asking about:\n\n• Booking a costume\n• Our collection & prices\n• Makeup / nail art classes\n• Contact details & hours\n\nOr type “show costumes” to browse what's available.",
  };
}

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [costumes, setCostumes] = useState<Costume[]>([]);
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const idRef = useRef(0);

  // Load costumes once
  useEffect(() => {
    fetch("/api/costumes")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setCostumes(data);
      })
      .catch(() => {});
  }, []);

  const nextId = () => ++idRef.current;

  const addBotMessage = (text: string, costume?: Costume[]) => {
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        { id: nextId(), role: "bot", text, costume },
      ]);
    }, 650);
  };

  const send = (raw?: string) => {
    const value = (raw ?? input).trim();
    if (!value) return;
    setMessages((prev) => [...prev, { id: nextId(), role: "user", text: value }]);
    setInput("");
    const reply = getBotReply(value, costumes);
    addBotMessage(reply.text, reply.costume);
  };

  // Auto-scroll to bottom
  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, typing, open]);

  return (
    <>
      {/* Floating launcher */}
      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close chat" : "Open chat"}
        initial={reduceMotion ? false : { opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.6 }}
        className="fixed bottom-6 right-6 z-[60] flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#fff6bf] via-[#ffd700] to-[#bc8421] text-black shadow-[0_0_30px_rgba(255,215,0,0.45)] transition-transform duration-300 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd700]"
      >
        {open ? (
          <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
        )}
        {/* Pulse dot */}
        {!open && (
          <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ffd700] opacity-75" />
            <span className="relative inline-flex h-4 w-4 rounded-full border-2 border-black bg-[#ffd700]" />
          </span>
        )}
      </motion.button>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 24, scale: 0.95 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed bottom-24 right-6 z-[60] flex h-[560px] max-h-[calc(100vh-8rem)] w-[380px] max-w-[calc(100vw-3rem)] flex-col overflow-hidden rounded-3xl border border-[#ffd700]/30 bg-[#0a0907]/95 shadow-[0_30px_80px_rgba(0,0,0,0.7)] backdrop-blur-2xl"
            role="dialog"
            aria-label="Chat assistant"
          >
            {/* Header */}
            <div className="relative shrink-0 overflow-hidden border-b border-white/10 bg-[#0d0c08] px-5 py-4">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#ffd700]/70 to-transparent" />
              <div className="flex items-center gap-3">
                <div className="relative flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#fff6bf] via-[#ffd700] to-[#bc8421] text-xl">
                  <span aria-hidden="true">👑</span>
                  <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#0a0907] bg-emerald-400" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-cinzel text-base font-semibold tracking-wide text-white">
                    CA Fashion Assistant
                  </p>
                  <p className="text-xs text-emerald-400">● Online — replies instantly</p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close chat"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white/70 transition hover:border-[#ffd700]/50 hover:text-[#ffd700]"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                </button>
              </div>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
              {messages.length === 0 && (
                <div className="space-y-4">
                  <div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-white/10 bg-white/[0.05] px-4 py-3 text-sm leading-6 text-white/85">
                    Hi there! 👋 I&apos;m the CA Fashion assistant. Ask me about costume
                    rentals, our course academy, or booking — or tap a suggestion below to get started.
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {SUGGESTIONS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => send(s)}
                        className="rounded-full border border-[#ffd700]/30 bg-[#ffd700]/[0.06] px-3 py-1.5 text-xs font-medium text-[#ffe477] transition hover:border-[#ffd700] hover:bg-[#ffd700]/[0.14]"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((m) => (
                <div key={m.id} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                      m.role === "user"
                        ? "rounded-tr-sm bg-gradient-to-br from-[#fff6bf] via-[#ffd700] to-[#d4af37] text-black"
                        : "rounded-tl-sm border border-white/10 bg-white/[0.05] text-white/85"
                    }`}
                  >
                    <p className="whitespace-pre-line">{m.text}</p>

                    {m.costume && m.costume.length > 0 && (
                      <div className="mt-3 space-y-2">
                        {m.costume.map((c) => (
                          <Link
                            key={c.id}
                            href={`/booking?costumeId=${c.id}`}
                            className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/30 p-2 transition hover:border-[#ffd700]/50"
                          >
                            <img
                              src={c.image}
                              alt={c.name}
                              className="h-12 w-12 shrink-0 rounded-lg object-cover"
                            />
                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold text-white">{c.name}</p>
                              <p className="truncate text-xs text-white/60">{c.category}</p>
                              <p className="text-xs font-semibold text-[#ffd700]">₹{c.price.toLocaleString("en-IN")}/day</p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {typing && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-1 rounded-2xl rounded-tl-sm border border-white/10 bg-white/[0.05] px-4 py-3">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-[#ffd700]" style={{ animationDelay: "0ms" }} />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-[#ffd700]" style={{ animationDelay: "150ms" }} />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-[#ffd700]" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
              className="shrink-0 border-t border-white/10 p-3"
            >
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your message…"
                  aria-label="Type your message"
                  className="flex-1 rounded-xl border border-white/10 bg-white/[0.05] px-4 py-2.5 text-sm text-white placeholder-white/40 outline-none transition focus:border-[#ffd700]/60"
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#fff6bf] via-[#ffd700] to-[#bc8421] text-black transition hover:brightness-110"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

