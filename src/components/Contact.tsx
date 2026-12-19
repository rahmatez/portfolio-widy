import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import {
  MdCheck,
  MdContentCopy,
  MdCopyright,
  MdLocationOn,
  MdMailOutline,
  MdOutlinePhone,
} from "react-icons/md";
import { FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { config } from "../config";
import "./styles/Contact.css";

interface Channel {
  icon: ReactNode;
  // What the copy button announces, e.g. "Copy email".
  name: string;
  label: string;
  // The text put on the clipboard; the full URL for profiles.
  copy: string;
  href?: string;
  external?: boolean;
}

const { contact } = config;

const channels: Channel[] = [
  {
    icon: <MdOutlinePhone />,
    name: "phone number",
    label: contact.phone,
    copy: contact.phone,
    href: `tel:${contact.phone.replace(/[^+\d]/g, "")}`,
  },
  {
    icon: <FaLinkedinIn />,
    name: "LinkedIn link",
    label: contact.linkedinLabel,
    copy: contact.linkedin,
    href: contact.linkedin,
    external: true,
  },
  {
    icon: <MdMailOutline />,
    name: "email",
    label: contact.email,
    copy: contact.email,
    href: `mailto:${contact.email}`,
  },
  {
    icon: <FaInstagram />,
    name: "Instagram link",
    label: contact.instagramLabel,
    copy: contact.instagram,
    href: contact.instagram,
    external: true,
  },
  {
    icon: <MdLocationOn />,
    name: "address",
    label: contact.address,
    copy: contact.address,
  },
];

// The Clipboard API needs a secure context; older browsers get the
// selection-based fallback.
const writeClipboard = async (text: string) => {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const field = document.createElement("textarea");
  field.value = text;
  field.setAttribute("readonly", "");
  field.style.position = "fixed";
  field.style.opacity = "0";
  document.body.appendChild(field);
  field.select();
  const ok = document.execCommand("copy");
  field.remove();
  if (!ok) throw new Error("Copy failed");
};

const CopyButton = ({ name, text }: { name: string; text: string }) => {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<number>();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await writeClipboard(text);
      setState("copied");
    } catch {
      setState("failed");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 2000);
  };

  const label = { idle: "Copy", copied: "Copied", failed: "Copy failed" }[state];

  return (
    <button
      type="button"
      className={`contact-copy is-${state}`}
      onClick={copy}
      aria-label={`Copy ${name}`}
      data-cursor="disable"
    >
      {state === "copied" ? <MdCheck aria-hidden="true" /> : <MdContentCopy aria-hidden="true" />}
      {state !== "idle" && <span aria-hidden="true">{label}</span>}
      {/* Read out the result; the visible text is hidden from screen readers. */}
      <span className="visually-hidden" role="status">
        {state === "idle" ? "" : `${label}: ${name}`}
      </span>
    </button>
  );
};

const Contact = () => {
  return (
    <section className="contact-section section-container" id="contact">
      <div className="contact-grid">
        <h2 className="section-heading contact-heading reveal">
          Let’s <br /> Connect
        </h2>
        <ul className="contact-list">
          {channels.map((channel) => (
            <li className="contact-item reveal" key={channel.label}>
              <span className="contact-icon" aria-hidden="true">
                {channel.icon}
              </span>
              {channel.href ? (
                <a
                  href={channel.href}
                  data-cursor="disable"
                  {...(channel.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {channel.label}
                </a>
              ) : (
                <span>{channel.label}</span>
              )}
              <CopyButton name={channel.name} text={channel.copy} />
            </li>
          ))}
        </ul>
      </div>
      <footer className="contact-footer">
        <p>
          Portfolio of <span>{config.developer.fullName}</span>
        </p>
        <p className="contact-copyright">
          <MdCopyright /> {new Date().getFullYear()}
        </p>
      </footer>
    </section>
  );
};

export default Contact;
