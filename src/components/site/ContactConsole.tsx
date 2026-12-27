import { useState, type FormEvent } from "react";
import { Button, Input, Select, Textarea } from "@/components/ui/primitives";
import { Send } from "lucide-react";

export function ContactConsole() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("general");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<{ text: string; tone: "idle" | "ok" | "err" }>({
    text: "Stored in Cloudflare D1 · no third-party forms · no R2",
    tone: "idle",
  });

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus({ text: "Fill in name, email, and message.", tone: "err" });
      return;
    }
    // Same rule as the Worker (/api/contact) so a bad address fails before the request.
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus({ text: "Enter a valid email address, for example you@domain.com.", tone: "err" });
      return;
    }
    setBusy(true);
    setStatus({ text: "Saving to D1...", tone: "idle" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), topic, message: message.trim() }),
      });
      const body = (await res.json()) as { ok?: boolean; id?: number; error?: string };
      if (!res.ok) throw new Error(body.error || "Failed to send message.");
      setName("");
      setEmail("");
      setTopic("general");
      setMessage("");
      setStatus({ text: `Saved to D1 (ref #${body.id}). I'll get back to you soon.`, tone: "ok" });
    } catch (err) {
      setStatus({
        text: err instanceof Error ? err.message : "Network error — email directly instead.",
        tone: "err",
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="glass-deep p-5 md:p-7 space-y-4" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="space-y-1.5 block">
          <span className="font-mono-label text-[9.5px] text-[#D4AF37]">/ Name</span>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={100}
            autoComplete="name"
            placeholder="Your name"
            required
          />
        </label>
        <label className="space-y-1.5 block">
          <span className="font-mono-label text-[9.5px] text-[#D4AF37]">/ Email</span>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            maxLength={160}
            autoComplete="email"
            placeholder="you@domain.com"
            required
          />
        </label>
      </div>

      <label className="space-y-1.5 block">
        <span className="font-mono-label text-[9.5px] text-[#D4AF37]">/ Topic</span>
        <Select value={topic} onChange={(e) => setTopic(e.target.value)}>
          <option value="general">General / Say hello</option>
          <option value="hackathon">Hackathon / Collab</option>
          <option value="kaizo">Kaizo — Video editing</option>
          <option value="engineering">Engineering build</option>
        </Select>
      </label>

      <label className="space-y-1.5 block">
        <span className="font-mono-label text-[9.5px] text-[#D4AF37]">/ Message</span>
        <Textarea
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          maxLength={2000}
          placeholder="What are you building?"
          required
        />
      </label>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <Button type="submit" variant="gold" size="lg" disabled={busy}>
          <Send className="w-3.5 h-3.5" />
          {busy ? "Saving..." : "Send to D1 →"}
        </Button>
        <span
          role="status"
          aria-live="polite"
          className={
            status.tone === "ok"
              ? "font-mono text-[11px] text-[#D4AF37]"
              : status.tone === "err"
              ? "font-mono text-[11px] text-[#F26378]"
              : "font-mono text-[10.5px] text-[#A3A098]"
          }
        >
          {status.text}
        </span>
      </div>
    </form>
  );
}
