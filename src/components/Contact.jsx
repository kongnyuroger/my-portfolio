import { useState } from "react";
import { motion } from "framer-motion";
import {
  SiGithub,
  SiLinkedin,
  SiX,
  SiTiktok,
} from "react-icons/si";
import { HiMail, HiLocationMarker, HiPhone } from "react-icons/hi";

const socialLinks = [
  { label: "GitHub", icon: SiGithub, url: "https://github.com/kongnyuroger" },
  { label: "LinkedIn", icon: SiLinkedin, url: "https://www.linkedin.com/in/kongnyu-roger-59b1a6322/" },
  { label: "X / Twitter", icon: SiX, url: "https://x.com/KongnyuRoger" },
  { label: "TikTok", icon: SiTiktok, url: "https://www.tiktok.com/@kongnyuroger" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-32 relative bg-background border-t border-surface transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Info Side */}
           <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="block text-muted text-xs font-semibold tracking-widest uppercase mb-4">
              04 / Contact
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-primary tracking-tight mb-8">
              Get in Touch
            </h2>
            <p className="text-lg text-muted mb-12 font-light leading-relaxed">
              I'm currently available for freelance work. If you have a project that needs some creative touch, let's connect.
            </p>

            <div className="space-y-8 mb-12">
               <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-primary mb-1">Email</h4>
                  <a href="mailto:kongnyuroger711@gmail.com" className="text-muted hover:text-primary transition-colors">kongnyuroger711@gmail.com</a>
               </div>
               <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-primary mb-1">Socials</h4>
                  <div className="flex gap-4 mt-2">
                    {socialLinks.map((s) => {
                      const Icon = s.icon;
                      return (
                        <a
                          key={s.label}
                          href={s.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={s.label}
                          className="text-muted hover:text-primary transition-colors"
                        >
                          <Icon size={20} />
                        </a>
                      );
                    })}
                  </div>
               </div>
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8 pt-4"
          >
            <div className="group">
              <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-primary mb-2">Name</label>
              <input
                id="name"
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                className="w-full py-4 border-b border-border bg-transparent text-primary focus:outline-none focus:border-primary transition-colors placeholder-muted"
                placeholder="John Doe"
              />
            </div>
            <div className="group">
              <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-primary mb-2">Email</label>
              <input
                id="email"
                type="email"
                name="email"
                required
                value={form.email}
                onChange={handleChange}
                className="w-full py-4 border-b border-border bg-transparent text-primary focus:outline-none focus:border-primary transition-colors placeholder-muted"
                placeholder="john@example.com"
              />
            </div>
            <div className="group">
              <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-primary mb-2">Message</label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                value={form.message}
                onChange={handleChange}
                className="w-full py-4 border-b border-border bg-transparent text-primary focus:outline-none focus:border-primary transition-colors placeholder-muted resize-none"
                placeholder="Tell us about your project..."
              />
            </div>

            <button
              type="submit"
              className="px-10 py-4 bg-primary text-secondary text-sm font-medium rounded-full hover:opacity-90 transition-opacity duration-300"
            >
              {submitted ? "Message Sent" : "Send Message"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
