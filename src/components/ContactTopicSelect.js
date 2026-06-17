import React, { useEffect, useRef, useState } from "react";

const TOPIC_OPTIONS = [
  { value: "Product Support", label: "Product Support" },
  { value: "Sales Inquiry", label: "Sales Inquiry" },
  { value: "Partnership", label: "Partnership" },
  { value: "Other", label: "Other" },
];

export default function ContactTopicSelect({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (!rootRef.current?.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const selected =
    TOPIC_OPTIONS.find((opt) => opt.value === value) ?? TOPIC_OPTIONS[0];

  return (
    <div className={`custom-select${open ? " custom-select--open" : ""}`} ref={rootRef}>
      <input type="hidden" name="topic" value={value} readOnly />
      <button
        type="button"
        id="contact-topic"
        className="custom-select__trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span>{selected.label}</span>
        <svg
          className="custom-select__chevron"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      {open && (
        <ul className="custom-select__menu" role="listbox" aria-labelledby="contact-topic">
          {TOPIC_OPTIONS.map((opt) => (
            <li key={opt.value} role="presentation">
              <button
                type="button"
                role="option"
                aria-selected={value === opt.value}
                className={`custom-select__option${
                  value === opt.value ? " is-selected" : ""
                }`}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
              >
                {opt.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
