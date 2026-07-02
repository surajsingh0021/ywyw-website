import { useState } from "react";
import Modal from "../ui/Modal";
import Alert from "../ui/Alert";
import Button from "../ui/Button";
import Icon from "../ui/Icon";
import { Input, Checkbox } from "../ui/Field";

/*
  CheckoutModal — the mock "Buy" flow (front-end prototype: nothing is charged or stored).
  Calm two-step: your details → confirmation. Plain validation, no urgency, and the
  compliance reminder that buying is self-selected — a webinar or 1-on-1 is always open.
*/
export default function CheckoutModal({ product, open, onClose }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [agree, setAgree] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [tried, setTried] = useState(false);

  const emailOk = email.includes("@") && email.includes(".");
  const ready = name.trim() && emailOk && agree;

  const close = () => {
    onClose?.();
    // reset quietly after the exit animation
    setTimeout(() => {
      setDone(false);
      setSubmitting(false);
      setTried(false);
      setName("");
      setEmail("");
      setAgree(false);
    }, 400);
  };

  const submit = (e) => {
    e.preventDefault();
    setTried(true);
    if (!ready) return;
    setSubmitting(true);
    // Simulated processing — front-end only.
    setTimeout(() => {
      setSubmitting(false);
      setDone(true);
    }, 900);
  };

  if (!product) return null;

  return (
    <Modal open={open} onClose={close} title={done ? "You're all set" : `Checkout — ${product.name}`}>
      {done ? (
        <div className="flex flex-col gap-4">
          <Alert tone="success" title="Purchase recorded (prototype)">
            This is a front-end prototype — no payment was taken and nothing was stored. On the real
            site, your receipt and next steps would arrive by email.
          </Alert>
          <div className="rounded-md border border-line bg-surface-alt/60 p-4">
            <p className="font-display text-h4 font-600">{product.name}</p>
            <p className="mt-1 flex items-center gap-2 text-small text-bark-700">
              <Icon name="tag" size={16} className="text-primary" /> {product.priceDisplay} · one-time
            </p>
            <p className="mt-2 text-small text-bark-600">
              Next: a real person guides you through completing your documents in one calm session.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button to="/myconsultation" fullWidth icon="arrowRight">
              Book your guided session
            </Button>
            <Button onClick={close} variant="outline" fullWidth>
              Done for now
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={submit} className="flex flex-col gap-5" noValidate>
          <div className="flex items-center justify-between gap-4 rounded-md border border-line bg-surface-alt/60 p-4">
            <div>
              <p className="font-display text-h4 font-600">{product.name}</p>
              <p className="text-small text-bark-600">One-time, all guidance included</p>
            </div>
            <p className="font-display text-h3 font-500 text-ink">{product.priceDisplay}</p>
          </div>

          <Input
            label="Your name"
            placeholder="First and last name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            error={tried && !name.trim() ? "We'll need a name for your documents." : undefined}
          />
          <Input
            label="Email"
            type="email"
            icon="mail"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            error={tried && !emailOk ? "That email looks incomplete." : undefined}
          />
          <Checkbox
            label="I understand YWYW is an educational service, not a law firm, and I'm choosing this package myself."
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
          />
          {tried && !agree && (
            <p className="flex items-center gap-1.5 text-small font-600 text-error">
              <Icon name="alert" size={15} /> Please confirm the note above to continue.
            </p>
          )}

          <Alert tone="info" title="Prototype checkout">
            No payment details are collected and nothing is charged — this simulates the real flow.
          </Alert>

          <Button type="submit" size="lg" fullWidth loading={submitting} icon={submitting ? undefined : "creditCard"}>
            {submitting ? "Completing checkout…" : "Complete checkout"}
          </Button>
          <p className="text-small text-bark-600">
            Prefer to learn first? A{" "}
            <span className="font-700 text-bark-700">free webinar</span> or a{" "}
            <span className="font-700 text-bark-700">free intro chat</span> is always open — no purchase needed.
          </p>
        </form>
      )}
    </Modal>
  );
}
