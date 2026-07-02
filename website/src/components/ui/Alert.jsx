import Icon from "./Icon";

/*
  Alert — warm, human status messaging. Never an alarm-red block for routine validation.
  Meaning paired with an icon + text, never colour alone.
*/
const tones = {
  info: { wrap: "bg-info/10 border-info/30 text-bark-700", icon: "info", iconColor: "text-info" },
  success: { wrap: "bg-success/10 border-success/30 text-bark-700", icon: "checkCircle", iconColor: "text-success" },
  warning: { wrap: "bg-warning/10 border-warning/35 text-bark-700", icon: "alert", iconColor: "text-warning" },
  error: { wrap: "bg-error/10 border-error/30 text-bark-700", icon: "alert", iconColor: "text-error" },
};

export default function Alert({ tone = "info", title, children, className = "" }) {
  const t = tones[tone];
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={["flex items-start gap-3 rounded-md border p-4", t.wrap, className].join(" ")}
    >
      <span className={["mt-0.5 shrink-0", t.iconColor].join(" ")}>
        <Icon name={t.icon} size={20} />
      </span>
      <div className="text-body">
        {title && <p className="font-700">{title}</p>}
        {children && <div className={title ? "mt-0.5 text-bark-600" : ""}>{children}</div>}
      </div>
    </div>
  );
}
