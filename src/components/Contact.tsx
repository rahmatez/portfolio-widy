import type { ReactNode } from "react";
import {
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
  label: string;
  href?: string;
  external?: boolean;
}

const { contact } = config;

const channels: Channel[] = [
  {
    icon: <MdOutlinePhone />,
    label: contact.phone,
    href: `tel:${contact.phone.replace(/[^+\d]/g, "")}`,
  },
  {
    icon: <FaLinkedinIn />,
    label: contact.linkedinLabel,
    href: contact.linkedin,
    external: true,
  },
  {
    icon: <MdMailOutline />,
    label: contact.email,
    href: `mailto:${contact.email}`,
  },
  {
    icon: <FaInstagram />,
    label: contact.instagramLabel,
    href: contact.instagram,
    external: true,
  },
  { icon: <MdLocationOn />, label: contact.address },
];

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
