import React, { useState } from "react";
import { Twitter, Facebook, Link2, Mail, Send } from "lucide-react";

export default function ShareBar({ title = "The Hundredth Monkey", variant = "inline" }) {
  const [copied, setCopied] = useState(false);
  const url = typeof window !== "undefined" ? window.location.origin : "";
  const text = `${title} — read it, share it, be the hundredth monkey.`;

  const items = [
    {
      key: "twitter",
      label: "X / Twitter",
      icon: Twitter,
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
    },
    {
      key: "facebook",
      label: "Facebook",
      icon: Facebook,
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    },
    {
      key: "email",
      label: "Email",
      icon: Mail,
      href: `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(text + "\n\n" + url)}`,
    },
    {
      key: "telegram",
      label: "Telegram",
      icon: Send,
      href: `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
    },
  ];

  const copyLink = async () => {
    const flash = () => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    };
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(url);
        return flash();
      }
      throw new Error("clipboard-unavailable");
    } catch (e) {
      // Fallback for sandboxed iframes / older browsers
      try {
        const ta = document.createElement("textarea");
        ta.value = url;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        flash();
      } catch (err) {
        // Last resort: open a prompt so user can copy manually
        window.prompt("Copy this link:", url);
      }
    }
  };

  return (
    <div
      className={
        "flex flex-wrap items-center gap-3 " +
        (variant === "stacked" ? "flex-col items-stretch" : "")
      }
      data-testid="share-bar"
    >
      <span className="eyebrow mr-2">Pass it on</span>
      {items.map(({ key, label, icon: Icon, href }) => (
        <a
          key={key}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ghost"
          aria-label={`Share on ${label}`}
          data-testid={`share-${key}`}
        >
          <Icon size={14} />
          <span>{label}</span>
        </a>
      ))}
      <button
        type="button"
        className="btn-ghost"
        onClick={copyLink}
        data-testid="share-copy-link"
      >
        <Link2 size={14} />
        <span>{copied ? "Copied!" : "Copy Link"}</span>
      </button>
    </div>
  );
}
