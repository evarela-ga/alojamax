/* Inline SVG icon set — minimal, stroke-based */
const Icon = ({ name, size = 18, stroke = 1.7, ...p }) => {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: stroke, strokeLinecap: "round", strokeLinejoin: "round", ...p };
  const paths = {
    home:   <><path d="M3 11.5 12 4l9 7.5"/><path d="M5 10.5V20h14v-9.5"/></>,
    book:   <><rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M8 3v4M16 3v4M3.5 10h17"/><circle cx="9" cy="14" r=".8"/><circle cx="13" cy="14" r=".8"/></>,
    cal:    <><rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M8 3v4M16 3v4M3.5 10h17"/></>,
    bed:    <><path d="M3 18v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7"/><path d="M3 18h18M7 11h4v3H7z"/></>,
    tag:    <><path d="M3 12V5a2 2 0 0 1 2-2h7l9 9-9 9-9-9Z"/><circle cx="8" cy="8" r="1.4"/></>,
    sliders:<><path d="M4 6h12M4 12h7M4 18h14"/><circle cx="18" cy="6" r="2"/><circle cx="13" cy="12" r="2"/><circle cx="8" cy="18" r="2"/></>,
    users:  <><circle cx="9" cy="9" r="3.5"/><path d="M2.5 19c.7-3 3.4-5 6.5-5s5.8 2 6.5 5"/><circle cx="17" cy="8" r="2.5"/><path d="M21.5 17c-.3-2-1.7-3.5-3.5-4"/></>,
    chat:   <><path d="M21 12c0 4.4-4 8-9 8a10 10 0 0 1-4-.9L3 20l1.1-4A8 8 0 0 1 3 12c0-4.4 4-8 9-8s9 3.6 9 8Z"/></>,
    bot:    <><rect x="4" y="8" width="16" height="11" rx="3"/><circle cx="9" cy="13.5" r="1"/><circle cx="15" cy="13.5" r="1"/><path d="M12 4v3M9 19v2M15 19v2"/></>,
    star:   <><path d="M12 3.5 14.6 9l5.9.8-4.3 4.1 1.1 5.8L12 16.9 6.7 19.7l1.1-5.8L3.5 9.8 9.4 9Z"/></>,
    gift:   <><rect x="3" y="9" width="18" height="12" rx="1.5"/><path d="M3 13h18M12 9v12"/><path d="M8 9c-1.5 0-3-1-3-2.5S6.5 4 8 4c2 0 4 5 4 5s2-5 4-5c1.5 0 3 1 3 2.5S17.5 9 16 9"/></>,
    chart:  <><path d="M4 20V8M10 20v-6M16 20V4M20 20H4"/></>,
    plug:   <><path d="M9 2v5M15 2v5M7 7h10v4a5 5 0 1 1-10 0z"/><path d="M12 16v5"/></>,
    cog:    <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.7l.1.1a2 2 0 0 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.7-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.7.3l-.1.1a2 2 0 0 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.7 1.6 1.6 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.7l-.1-.1a2 2 0 0 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.7.3h.1a1.6 1.6 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.7-.3l.1-.1a2 2 0 0 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.7v.1a1.6 1.6 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/></>,
    rocket: <><path d="M5 15c-1 3-1 5-1 5s2 0 5-1"/><path d="M13.5 6.5C16 4 19 4 20 4s0 3-2.5 5.5L11 16l-3-3 5.5-6.5z"/><path d="M11 16l-2 2-2-2 2-2"/></>,
    help:   <><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 1-1 1.7M12 17v.01"/></>,
    bell:   <><path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10.3 21a2 2 0 0 0 3.4 0"/></>,
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></>,
    chev:   <><path d="m6 9 6 6 6-6"/></>,
    arrow:  <><path d="M5 12h14M13 6l6 6-6 6"/></>,
    check:  <><path d="m5 12 5 5 9-10"/></>,
    plus:   <><path d="M12 5v14M5 12h14"/></>,
    x:      <><path d="M6 6l12 12M18 6 6 18"/></>,
    upload: <><path d="M12 3v14M5 10l7-7 7 7"/><path d="M5 21h14"/></>,
    download:<><path d="M12 21V7M5 14l7 7 7-7M5 3h14"/></>,
    filter: <><path d="M3 5h18l-7 9v6l-4-2v-4z"/></>,
    sparkle:<><path d="M12 3v6M12 15v6M3 12h6M15 12h6M5.6 5.6l3.2 3.2M15.2 15.2l3.2 3.2M5.6 18.4l3.2-3.2M15.2 8.8l3.2-3.2"/></>,
    wallet: <><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18"/><circle cx="16" cy="14.5" r="1.2"/></>,
    flag:   <><path d="M5 3v18M5 4h13l-2 4 2 4H5"/></>,
    globe:  <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></>,
    user:   <><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></>,
    map:    <><path d="m9 4-5 2v14l5-2 6 2 5-2V4l-5 2z"/><path d="M9 4v14M15 6v14"/></>,
    img:    <><rect x="3.5" y="4.5" width="17" height="15" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="m4 18 5-5 4 4 3-3 4 4"/></>,
    eye:    <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></>,
    edit:   <><path d="M4 20h4l11-11-4-4L4 16Z"/><path d="m13 6 4 4"/></>,
    phone:  <><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8 9.5a16 16 0 0 0 6 6l1.1-1.1a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6A2 2 0 0 1 22 16.9z"/></>,
    mail:   <><rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>,
    money:  <><rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M7 9v6M17 9v6"/></>,
    pin:    <><path d="M12 22s7-6.5 7-13a7 7 0 0 0-14 0c0 6.5 7 13 7 13z"/><circle cx="12" cy="9" r="2.5"/></>,
    wifi:   <><path d="M2 9a16 16 0 0 1 20 0M5 13a11 11 0 0 1 14 0M8.5 16.5a6 6 0 0 1 7 0"/><circle cx="12" cy="20" r="1"/></>,
    coffee: <><path d="M3 9h14v6a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z"/><path d="M17 11h2a2.5 2.5 0 0 1 0 5h-2M7 3v3M11 3v3M15 3v3"/></>,
    car:    <><path d="M5 16h14M6 16v2M18 16v2M4 13l2-5a2 2 0 0 1 2-1.5h8a2 2 0 0 1 2 1.5l2 5"/><circle cx="8" cy="16" r="1.2"/><circle cx="16" cy="16" r="1.2"/></>,
    paw:    <><circle cx="6" cy="10" r="1.7"/><circle cx="10" cy="6" r="1.7"/><circle cx="14" cy="6" r="1.7"/><circle cx="18" cy="10" r="1.7"/><path d="M9 14c-2 1-3 3-2.5 4.5C7 20 9 19 12 18s5 2 5.5.5C18 17 17 15 15 14a5 5 0 0 0-6 0z"/></>,
    snow:   <><path d="M12 3v18M3 12h18M5 5l14 14M5 19 19 5"/></>,
    sun:    <><circle cx="12" cy="12" r="3.5"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M5 19l1.5-1.5"/></>,
    drag:   <><circle cx="9" cy="6" r="1.2"/><circle cx="9" cy="12" r="1.2"/><circle cx="9" cy="18" r="1.2"/><circle cx="15" cy="6" r="1.2"/><circle cx="15" cy="12" r="1.2"/><circle cx="15" cy="18" r="1.2"/></>,
    play:   <><path d="M6 4v16l14-8z"/></>,
    pause:  <><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></>,
    send:   <><path d="m3 11 18-8-8 18-2-8z"/></>,
    book2:  <><path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/></>,
    layers: <><path d="m12 2 10 6-10 6L2 8z"/><path d="m2 14 10 6 10-6"/></>,
    activity:<><path d="M3 12h4l3-9 4 18 3-9h4"/></>,
    shield: <><path d="M12 3 4 6v6c0 5 4 8 8 9 4-1 8-4 8-9V6z"/></>,
    sparkles:<><path d="m12 3 1.8 4.5L18 9l-4.2 1.5L12 15l-1.8-4.5L6 9l4.2-1.5z"/><path d="M19 14l.8 2L22 17l-2.2.7L19 20l-.8-2.3L16 17l2.2-1z"/></>,
    house:  <><path d="M3 11.5 12 4l9 7.5V20h-6v-6h-6v6H3z"/></>,
    target: <><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.3"/></>,
  };
  return <svg {...common}>{paths[name] || null}</svg>;
};
window.Icon = Icon;

/* AlojaMax brand mark — house + chat bubble + spark */
const Brandmark = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <defs>
      <linearGradient id="amG" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
        <stop stopColor="#0e3a6c"/><stop offset=".5" stopColor="#1aa6a8"/><stop offset="1" stopColor="#27c279"/>
      </linearGradient>
    </defs>
    <path d="M20 4c8.8 0 16 6.9 16 15.4 0 4.2-1.7 8-4.6 10.8-.4.4-.5 1-.4 1.5l1.1 4c.2.7-.6 1.2-1.2.8l-4.1-2.5c-.4-.2-.9-.3-1.3-.1-1.7.6-3.5 1-5.5 1-8.8 0-16-6.9-16-15.4S11.2 4 20 4z" fill="url(#amG)"/>
    <path d="M14 22.5 20 17l6 5.5V29h-3.5v-3.5h-5V29H14z" fill="#fff"/>
    <circle cx="29" cy="11" r="1.6" fill="#fff"/>
  </svg>
);
window.Brandmark = Brandmark;
