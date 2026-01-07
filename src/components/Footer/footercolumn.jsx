import React from 'react'

const FooterColumn = ({ title, links }) => (
  <div>
    <h3 className="text-lg font-bold mb-6" style={{ color: "var(--primary-green)" }}>
      {title}
    </h3>

    <ul className="space-y-3">
      {links.map(({ label, href }) => (
        <li key={label}>
          <a
            href={href}
            className="text-base hover:underline transition-all"
            style={{ color: "var(--primary-green)" }}
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  </div>
);


export default FooterColumn
