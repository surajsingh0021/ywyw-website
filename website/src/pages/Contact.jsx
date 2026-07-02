import { useState } from "react";
import PageHeader from "../components/common/PageHeader";
import Section from "../components/ui/Section";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Icon from "../components/ui/Icon";
import Alert from "../components/ui/Alert";
import { Input, Textarea, Select, Checkbox } from "../components/ui/Field";
import Reveal from "../components/motion/Reveal";

const contactMethods = [
  { icon: "mail", label: "Email us", value: "hello@ywyw.us", href: "mailto:hello@ywyw.us" },
  { icon: "clock", label: "Typical reply", value: "Within 1–2 business days" },
  { icon: "globe", label: "Webinars", value: "English & Spanish, every week" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", topic: "general", message: "", consent: false });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success

  const set = (key) => (e) => {
    const val = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm((f) => ({ ...f, [key]: val }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Please add your name so we know who we're talking to.";
    if (!form.email.trim()) e.email = "We'll need an email to reply to.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "That email looks incomplete — mind checking it?";
    if (!form.message.trim()) e.message = "Tell us a little about what you're wondering.";
    else if (form.message.trim().length < 10) e.message = "A sentence or two helps us help you.";
    if (!form.consent) e.consent = "Please tick this so we can email you back.";
    return e;
  };

  const submit = (e) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length) return;
    setStatus("loading");
    // Mock async submit — front-end only.
    setTimeout(() => setStatus("success"), 1400);
  };

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Have a question? We're glad to help"
        mark="glad to help"
        intro="Send us a note and a real person will get back to you. No pressure, no sales script — just a calm, helpful reply."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr]">
          {/* Form */}
          <Reveal>
            {status === "success" ? (
              <Card className="flex flex-col items-start gap-5">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-success/10 text-success">
                  <Icon name="checkCircle" size={34} />
                </span>
                <h2 className="font-display text-h2 font-500">Thank you — your note is on its way</h2>
                <p className="measure text-body text-bark-600">
                  We've received your message and a real person will reply within 1–2 business days. (This is a
                  prototype, so no email is actually sent.) In the meantime, you're welcome to browse a free
                  webinar.
                </p>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button to="/webinars" icon="arrowRight">
                    Browse free webinars
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setStatus("idle");
                      setForm({ name: "", email: "", topic: "general", message: "", consent: false });
                    }}
                  >
                    Send another message
                  </Button>
                </div>
              </Card>
            ) : (
              <Card>
                <form onSubmit={submit} noValidate className="flex flex-col gap-6">
                  {Object.keys(errors).length > 0 && (
                    <Alert tone="error" title="Just a couple of things to fix">
                      Please check the highlighted fields below — we want to make sure we can reach you.
                    </Alert>
                  )}
                  <div className="grid gap-6 sm:grid-cols-2">
                    <Input
                      label="Your name"
                      placeholder="First and last name"
                      value={form.name}
                      onChange={set("name")}
                      error={errors.name}
                      autoComplete="name"
                    />
                    <Input
                      label="Email"
                      type="email"
                      icon="mail"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={set("email")}
                      error={errors.email}
                      autoComplete="email"
                    />
                  </div>
                  <Select label="What's this about?" value={form.topic} onChange={set("topic")}>
                    <option value="general">A general question</option>
                    <option value="webinar">Webinars</option>
                    <option value="consultation">1-on-1 consultations</option>
                    <option value="accessibility">Accessibility</option>
                    <option value="other">Something else</option>
                  </Select>
                  <Textarea
                    label="Your message"
                    placeholder="Tell us what you're wondering about — plain words are perfect."
                    value={form.message}
                    onChange={set("message")}
                    error={errors.message}
                    hint={!errors.message ? "We read every message. There's no wrong question here." : undefined}
                  />
                  <div className="flex flex-col gap-2">
                    <Checkbox
                      label="It's okay to email me back about my question."
                      checked={form.consent}
                      onChange={set("consent")}
                    />
                    {errors.consent && (
                      <p className="flex items-center gap-1.5 text-small font-600 text-error">
                        <Icon name="alert" size={15} /> {errors.consent}
                      </p>
                    )}
                  </div>
                  <div>
                    <Button type="submit" size="lg" icon="arrowRight" loading={status === "loading"} disabled={status === "loading"}>
                      {status === "loading" ? "Sending…" : "Send message"}
                    </Button>
                  </div>
                  <p className="text-small text-bark-600">
                    We'll only use your details to reply. We never share them, and we won't add you to anything
                    without asking.
                  </p>
                </form>
              </Card>
            )}
          </Reveal>

          {/* Aside */}
          <Reveal delay={0.08} className="flex flex-col gap-6">
            <Card className="flex flex-col gap-5">
              <h3 className="font-display text-h3 font-500">Other ways to reach us</h3>
              <ul className="flex flex-col gap-4">
                {contactMethods.map((m) => (
                  <li key={m.label} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                      <Icon name={m.icon} size={20} />
                    </span>
                    <div>
                      <p className="text-small font-700 text-bark-600">{m.label}</p>
                      {m.href ? (
                        <a href={m.href} className="text-body font-700 text-primary hover:text-primary-hover">
                          {m.value}
                        </a>
                      ) : (
                        <p className="text-body font-700 text-bark-700">{m.value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </Card>
            <Alert tone="info" title="What we can and can't do">
              We're happy to help you find the right webinar or explain how something works. We can't give legal,
              tax, or investment advice, or tell you which plan to choose — that's what the education and your own
              decision are for.
            </Alert>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
