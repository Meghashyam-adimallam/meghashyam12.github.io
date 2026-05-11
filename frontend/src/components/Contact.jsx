import { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { Send, Mail, Linkedin, Github, ArrowUpRight, Check } from "lucide-react";
import { profile } from "../data/mock";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { toast } from "sonner";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const onChange = (e) => setForm((s) => ({ ...s, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in name, email, and message.");
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/contact`, form);
      setSent(true);
      toast.success("Message received. I'll get back to you soon.");
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSent(false), 4000);
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Couldn't send right now. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-24 md:py-32 border-t border-white/5"
      data-testid="contact-section"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-cyan-400">
            // 07 — Contact
          </p>
          <h2 className="font-display mt-4 text-4xl sm:text-6xl font-bold tracking-tighter text-white text-balance">
            Let&rsquo;s build something
            <br />
            <span className="font-serif italic text-neutral-300">that actually ships.</span>
          </h2>
          <p className="mt-5 max-w-xl text-neutral-400 text-base sm:text-lg leading-relaxed">
            Open to AI/ML Engineering, Generative AI, Applied ML, and MLOps roles.
            Drop a message — I read every one.
          </p>
        </motion.div>

        <div className="mt-14 grid lg:grid-cols-12 gap-10">
          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            onSubmit={onSubmit}
            className="lg:col-span-7 space-y-5"
            data-testid="contact-form"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
                  Name
                </label>
                <Input
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  placeholder="Your name"
                  className="mt-2 bg-transparent border-white/10 text-white placeholder:text-neutral-600 focus-visible:border-cyan-400 focus-visible:ring-cyan-400/20 h-11"
                  data-testid="contact-input-name"
                />
              </div>
              <div>
                <label className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
                  Email
                </label>
                <Input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={onChange}
                  placeholder="you@company.com"
                  className="mt-2 bg-transparent border-white/10 text-white placeholder:text-neutral-600 focus-visible:border-cyan-400 focus-visible:ring-cyan-400/20 h-11"
                  data-testid="contact-input-email"
                />
              </div>
            </div>

            <div>
              <label className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
                Subject
              </label>
              <Input
                name="subject"
                value={form.subject}
                onChange={onChange}
                placeholder="What's this about?"
                className="mt-2 bg-transparent border-white/10 text-white placeholder:text-neutral-600 focus-visible:border-cyan-400 focus-visible:ring-cyan-400/20 h-11"
                data-testid="contact-input-subject"
              />
            </div>

            <div>
              <label className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
                Message
              </label>
              <Textarea
                name="message"
                value={form.message}
                onChange={onChange}
                placeholder="Tell me about the role, project, or idea…"
                rows={6}
                className="mt-2 bg-transparent border-white/10 text-white placeholder:text-neutral-600 focus-visible:border-cyan-400 focus-visible:ring-cyan-400/20"
                data-testid="contact-input-message"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="submit"
                disabled={loading || sent}
                className="inline-flex items-center gap-2 bg-white text-black hover:bg-neutral-200 disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-200 px-6 py-3 rounded-full text-sm font-medium"
                data-testid="contact-submit-btn"
              >
                {sent ? (
                  <>
                    <Check className="h-4 w-4" />
                    Sent
                  </>
                ) : (
                  <>
                    {loading ? "Sending…" : "Send Message"}
                    <Send className="h-3.5 w-3.5" />
                  </>
                )}
              </button>
              <p className="font-mono text-xs text-neutral-500">
                Typical response · within 24 hours
              </p>
            </div>
          </motion.form>

          {/* Direct contact card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-white/10 bg-neutral-950/60 p-6 sm:p-8">
              <p className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
                Or reach out directly
              </p>
              <ul className="mt-6 space-y-4">
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="group flex items-center justify-between gap-4 py-3 border-b border-white/5 hover:border-white/15 transition-colors duration-200"
                    data-testid="contact-email-link"
                  >
                    <span className="flex items-center gap-3">
                      <Mail className="h-4 w-4 text-cyan-400" />
                      <span className="text-sm text-neutral-200 break-all">
                        {profile.email}
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-neutral-500 group-hover:text-white group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform duration-200" />
                  </a>
                </li>
                <li>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 py-3 border-b border-white/5 hover:border-white/15 transition-colors duration-200"
                    data-testid="contact-linkedin-link"
                  >
                    <span className="flex items-center gap-3">
                      <Linkedin className="h-4 w-4 text-cyan-400" />
                      <span className="text-sm text-neutral-200">LinkedIn</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-neutral-500 group-hover:text-white transition-colors duration-200" />
                  </a>
                </li>
                <li>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 py-3 hover:border-white/15 transition-colors duration-200"
                    data-testid="contact-github-link"
                  >
                    <span className="flex items-center gap-3">
                      <Github className="h-4 w-4 text-cyan-400" />
                      <span className="text-sm text-neutral-200">GitHub</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-neutral-500 group-hover:text-white transition-colors duration-200" />
                  </a>
                </li>
              </ul>

              <div className="mt-8 pt-6 border-t border-white/5">
                <p className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                  Based in
                </p>
                <p className="mt-2 text-white">{profile.location}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
