import { useState } from "react";
import { ArrowUpRight, Globe, MapPin, MessageCircle, Send } from "lucide-react";
import { PROJECT_TYPES, SITE } from "../data/content";
import { Reveal, SectionHead, SplitText } from "./Motion";
import Button from "./Button";
import { InstagramIcon, TikTokIcon } from "./Icons";

const EMPTY = { name: "", email: "", type: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const update = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
    setSent(false);
  };

  const validate = () => {
    const er = {};
    if (!form.name.trim()) er.name = "Please tell me your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) er.email = "Please enter a valid email address.";
    if (!form.type) er.type = "Choose a project type.";
    if (form.message.trim().length < 10) er.message = "A few more words, please (at least 10 characters).";
    return er;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const er = validate();
    setErrors(er);
    if (Object.keys(er).length) {
      const first = Object.keys(er)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    const text = [
      "Hi Revan, I'd like to talk about a project.",
      "",
      `*Name:* ${form.name.trim()}`,
      `*Email:* ${form.email.trim()}`,
      `*Project type:* ${form.type}`,
      "",
      `*Message:*`,
      form.message.trim(),
    ].join("\n");
    const url = `https://wa.me/${SITE.whatsappRaw}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container contact__grid">
        <div className="contact__left">
          <SectionHead index="08" label="Contact" />
          <h2 id="contact-title" className="display contact__title">
            <SplitText text="Let's Create Something Meaningful." />
          </h2>
          <Reveal as="p" className="lead" delay={0.1}>
            Have a project, collaboration, or an interesting idea? I&apos;d love to hear about it.
          </Reveal>

          <Reveal className="contact__wa" delay={0.15}>
            <Button href={SITE.whatsapp} icon={<MessageCircle size={18} />}>
              Chat on WhatsApp
            </Button>
            <span className="contact__num">WhatsApp Business · {SITE.whatsappNumber}</span>
          </Reveal>

          <Reveal as="ul" className="contact__links" delay={0.2}>
            <li>
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="clink">
                <InstagramIcon /> <span>Instagram</span> <em>@Agusrev17</em> <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a href={SITE.tiktok} target="_blank" rel="noopener noreferrer" className="clink">
                <TikTokIcon /> <span>TikTok</span> <em>@Raesyastudio.id</em> <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a href={SITE.website} target="_blank" rel="noopener noreferrer" className="clink">
                <Globe size={20} aria-hidden="true" /> <span>Website</span> <em>raesyastudio.my.id</em>{" "}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </li>
            <li className="clink clink--static">
              <MapPin size={20} aria-hidden="true" /> <span>Location</span> <em>Nganjuk, Jawa Timur, Indonesia</em>
            </li>
          </Reveal>
        </div>

        <Reveal className="contact__right" y={40}>
          <form className="form" onSubmit={onSubmit} noValidate aria-label="Contact form">
            <p className="form__hint">Sends your message to WhatsApp, pre-formatted.</p>

            <div className={`field ${errors.name ? "has-error" : ""}`}>
              <label htmlFor="f-name">Name</label>
              <input
                id="f-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                value={form.name}
                onChange={update("name")}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "e-name" : undefined}
              />
              {errors.name && (
                <small id="e-name" role="alert">
                  {errors.name}
                </small>
              )}
            </div>

            <div className={`field ${errors.email ? "has-error" : ""}`}>
              <label htmlFor="f-email">Email</label>
              <input
                id="f-email"
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={update("email")}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "e-email" : undefined}
              />
              {errors.email && (
                <small id="e-email" role="alert">
                  {errors.email}
                </small>
              )}
            </div>

            <div className={`field ${errors.type ? "has-error" : ""}`}>
              <label htmlFor="f-type">Project Type</label>
              <select
                id="f-type"
                name="type"
                value={form.type}
                onChange={update("type")}
                aria-invalid={Boolean(errors.type)}
                aria-describedby={errors.type ? "e-type" : undefined}
              >
                <option value="">Select a project type</option>
                {PROJECT_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              {errors.type && (
                <small id="e-type" role="alert">
                  {errors.type}
                </small>
              )}
            </div>

            <div className={`field ${errors.message ? "has-error" : ""}`}>
              <label htmlFor="f-message">Message</label>
              <textarea
                id="f-message"
                name="message"
                rows="5"
                placeholder="Tell me about your idea…"
                value={form.message}
                onChange={update("message")}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "e-message" : undefined}
              />
              {errors.message && (
                <small id="e-message" role="alert">
                  {errors.message}
                </small>
              )}
            </div>

            <Button type="submit" icon={<Send size={18} />} className="form__submit">
              Send via WhatsApp
            </Button>
            <p className="form__status" role="status" aria-live="polite">
              {sent ? "WhatsApp should have opened with your message. If not, tap “Chat on WhatsApp” instead." : ""}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
