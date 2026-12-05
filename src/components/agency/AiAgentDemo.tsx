"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowUpRight, Mic, RotateCcw, Send, Sparkles, Volume2 } from "lucide-react";
import s from "./ai-agent-demo.module.css";

type Reply = { text: string; sources: string[]; mode: "live" | "sample"; fallback?: boolean };
type Turn = { question: string; reply?: Reply };
type Recognition = {
  lang: string;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
};
type VoiceWindow = Window & {
  SpeechRecognition?: new () => Recognition;
  webkitSpeechRecognition?: new () => Recognition;
};

const prompts = [
  "What needs my attention today?",
  "Which invoices are overdue?",
  "Draft a reply to Orchard Dental.",
];

const quoteParams = new URLSearchParams({
  service: "AI Operations Assistant",
  message: "I tried the Operations Assistant demo and would like to discuss an agent for my business.\n\nThe workflow I want to automate:\n",
});

const endpoint = "/api/agent-demo";
const noBrowserEvents = () => () => {};
const serverVoiceSupport = () => false;
const supportsMic = () => {
  const browser = window as VoiceWindow;
  return Boolean(browser.SpeechRecognition || browser.webkitSpeechRecognition);
};
const supportsReading = () => "speechSynthesis" in window;

export default function AiAgentDemo() {
  const [mode, setMode] = useState<Reply["mode"] | null>(null);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [input, setInput] = useState("");
  const [notice, setNotice] = useState("");
  const [requestError, setRequestError] = useState("");
  const [busy, setBusy] = useState(false);
  const [listening, setListening] = useState(false);
  const voice = useSyncExternalStore(noBrowserEvents, supportsMic, serverVoiceSupport);
  const readAloud = useSyncExternalStore(noBrowserEvents, supportsReading, serverVoiceSupport);
  const [speaking, setSpeaking] = useState(false);
  const activeRequest = useRef<AbortController | null>(null);
  const speech = useRef<Recognition | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const transcript = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(endpoint, { signal: controller.signal })
      .then((response) => response.ok ? response.json() : null)
      .then((value) => {
        if (value?.mode === "live" || value?.mode === "sample") setMode(value.mode);
      })
      .catch(() => {});
    return () => {
      controller.abort();
      activeRequest.current?.abort();
      const recognition = speech.current;
      speech.current = null;
      recognition?.abort();
      utteranceRef.current = null;
      window.speechSynthesis?.cancel();
    };
  }, []);

  useEffect(() => {
    const box = transcript.current;
    if (box) box.scrollTop = box.scrollHeight;
  }, [turns, busy, requestError]);

  async function ask(question: string, spoken = false) {
    const text = question.trim();
    if (!text || text.length > 500 || activeRequest.current) return;
    const history = turns.filter((turn) => turn.reply).slice(-4);
    const conversation = history.flatMap((turn) => [
      { role: "user", content: turn.question },
      { role: "assistant", content: turn.reply!.text },
    ]);
    const controller = new AbortController();
    activeRequest.current = controller;
    stopAudio();
    setTurns([...history, { question: text }]);
    setInput("");
    setRequestError("");
    setNotice("");
    setBusy(true);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ turns: [...conversation, { role: "user", content: text }] }),
        signal: controller.signal,
      });
      const reply = await response.json();
      if (!response.ok) throw new Error(reply.error || "Couldn’t get a reply. Try again.");
      setTurns([...history, { question: text, reply }]);
      if (reply.fallback) setNotice("Live replies are temporarily unavailable. Showing an example reply.");
      else setMode(reply.mode);
      if (spoken && readAloud) playReply(reply.text);
    } catch (error) {
      if (!controller.signal.aborted) {
        setRequestError(error instanceof Error ? error.message : "Couldn’t get a reply. Try again.");
        setInput(text);
      }
    } finally {
      if (activeRequest.current === controller) {
        activeRequest.current = null;
        setBusy(false);
      }
    }
  }

  function stopAudio() {
    utteranceRef.current = null;
    window.speechSynthesis?.cancel();
    setSpeaking(false);
  }

  function playReply(text: string) {
    stopAudio();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utteranceRef.current = utterance;
    utterance.onend = () => {
      if (utteranceRef.current === utterance) {
        utteranceRef.current = null;
        setSpeaking(false);
      }
    };
    utterance.onerror = () => {
      if (utteranceRef.current === utterance) {
        utteranceRef.current = null;
        setSpeaking(false);
        setNotice("Audio couldn’t play. You can read the answer or try Hear reply.");
      }
    };
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }

  function toggleMic() {
    if (speech.current) {
      speech.current.stop();
      return;
    }
    const browser = window as VoiceWindow;
    const Recognition = browser.SpeechRecognition || browser.webkitSpeechRecognition;
    if (!Recognition) return;

    stopAudio();
    const recognition = new Recognition();
    let heard = "";
    let failed = false;
    recognition.lang = "en-US";
    recognition.onresult = ({ results }) => {
      if (speech.current !== recognition) return;
      heard = (results[0]?.[0]?.transcript ?? "").trim().slice(0, 500);
    };
    recognition.onerror = () => {
      if (speech.current !== recognition) return;
      failed = true;
      setNotice("The microphone couldn’t be used. Check browser permissions or type your question.");
    };
    recognition.onend = () => {
      if (speech.current !== recognition) return;
      speech.current = null;
      setListening(false);
      if (heard) {
        void ask(heard, true);
      } else if (!failed) {
        setNotice("I didn’t catch anything. Try the microphone again or type your question.");
      }
    };
    speech.current = recognition;
    setNotice("");
    try {
      recognition.start();
      setListening(true);
    } catch {
      speech.current = null;
      setNotice("The microphone couldn’t start. You can type your question.");
    }
  }

  function reset() {
    activeRequest.current?.abort();
    activeRequest.current = null;
    const recognition = speech.current;
    speech.current = null;
    recognition?.abort();
    stopAudio();
    setListening(false);
    setBusy(false);
    setTurns([]);
    setInput("");
    setNotice("");
    setRequestError("");
  }

  return (
    <section className={s.demo} aria-label="Operations Assistant demo">
      <header className={s.header}>
        <div className={s.identity}>
          <span className={s.icon}><Sparkles size={21} aria-hidden="true" /></span>
          <div>
            <h3>Operations Assistant</h3>
            <p>{mode === "live" ? "Live AI · Sample business" : mode === "sample" ? "Sample mode · Example replies" : "Sample business workspace"}</p>
          </div>
        </div>
        <button type="button" className={s.iconButton} onClick={reset} aria-label="Start a new chat" disabled={!turns.length && !input}>
          <RotateCcw size={17} aria-hidden="true" />
        </button>
      </header>

      <div className={s.transcript} ref={transcript} role="log" aria-label="Demo conversation">
        <p className={s.welcome}>Ask about invoices, deadlines, or new enquiries in this sample business.</p>
        {turns.map((turn, index) => (
          <div className={s.turn} key={index}>
            <p className={s.question}><span>You</span>{turn.question}</p>
            {turn.reply && (
              <div className={s.reply}>
                <p className={s.replyLabel}>{turn.reply.mode === "live" ? "Amex agent" : "Example reply"}</p>
                <p>{turn.reply.text}</p>
                {turn.reply.sources.length > 0 && (
                  <ul aria-label="Sample sources checked">
                    {turn.reply.sources.map((source) => <li key={source}>{source}</li>)}
                  </ul>
                )}
                {readAloud && index === turns.length - 1 && (
                  <button type="button" className={s.listen} onClick={() => speaking ? stopAudio() : playReply(turn.reply!.text)}>
                    <Volume2 size={16} aria-hidden="true" /> {speaking ? "Stop audio" : "Hear reply"}
                  </button>
                )}
              </div>
            )}
          </div>
        ))}
        {busy && <p className={s.pending}><span aria-hidden="true" /> Checking sample records…</p>}
        {requestError && <p className={s.notice} role="alert">{requestError}</p>}
      </div>

      <div className={s.prompts} aria-label="Suggested questions">
        {prompts.map((prompt) => <button type="button" key={prompt} disabled={busy || listening} onClick={() => ask(prompt)}>{prompt}</button>)}
      </div>
      <form className={s.composer} onSubmit={(event) => { event.preventDefault(); void ask(input); }}>
        <input aria-label="Ask the demo agent" value={input} onChange={(event) => setInput(event.target.value)} maxLength={500} placeholder="Ask a question…" />
        {voice && (
          <button type="button" className={s.iconButton} onClick={toggleMic} aria-label={listening ? "Stop microphone" : "Speak your question"} aria-pressed={listening} disabled={busy}>
            <Mic size={19} aria-hidden="true" />
          </button>
        )}
        <button type="submit" className={s.send} aria-label="Send question" disabled={!input.trim() || busy || listening}>
          <Send size={18} aria-hidden="true" />
        </button>
      </form>
      {listening && <p className={s.notice} role="status">Listening… Your question sends when you finish speaking.</p>}
      {notice && <p className={s.notice} role="status">{notice}</p>}
      <footer className={s.footer}>
        <p>{voice ? "The microphone sends your question after you speak and plays the answer if audio is supported. " : ""}Use sample details only.</p>
        <Link href={`/contact?${quoteParams}#start-project`}>Request a quote <ArrowUpRight size={15} aria-hidden="true" /></Link>
      </footer>
    </section>
  );
}
