import { useState, useEffect } from "react";
import birthdayCake1 from "./images/birthday-cake-1.jpg";
import birthdayCake2 from "./images/birthday-cake-2.jpg";
import birthdayCake3 from "./images/birthday-cake-3.jpg";
import birthdayCake4 from "./images/birthday-cake-4.jpg";
import birthdayCake5 from "./images/birthday-cake-5.jpg";
import holidayCakeImg from "./images/holiday-cake.jpg";
import bridalshowerCake1 from "./images/bridalshower-cake-1.jpg";
import bridalshowerCake2 from "./images/bridalshower-cake-2.jpg";
import weddingCakeImg from "./images/wedding-cake.jpg";
import babyshowerCakeImg from "./images/babyshower-cake.jpg";
import graduationCakeImg from "./images/graduation-cake.jpg";
import baptismCake1 from "./images/baptism-cake-1.jpg";
import baptismCake2 from "./images/baptism-cake-2.jpg";
import anniversaryCakeImg from "./images/anniversary-cake.jpg";
import cupcakesImg from "./images/cupcakes.jpg";
import cannoliImg from "./images/cannoli.jpg";
import cookiesImg from "./images/cookies.jpg";
import veganImg from "./images/vegan.jpg";

const NAV_LINKS = ["Home", "Menu", "About", "Gallery", "Contact"];

const MENU_ITEMS = [
  // 🎂 Cakes
  {
    id: 1,
    category: "Cakes",
    name: "Birthday Cake",
    desc: "Custom designed, personalized just for your special day",
    price: "Custom",
    tag: "Bestseller",
    imgs: [
      birthdayCake1,
      birthdayCake2,
      birthdayCake3,
      birthdayCake4,
      birthdayCake5,
    ],
  },
  {
    id: 2,
    category: "Cakes",
    name: "Wedding Cake",
    desc: "Elegant tiered masterpieces for your perfect day",
    price: "Custom",
    tag: "Premium",
    imgs: [weddingCakeImg],
  },
  {
    id: 3,
    category: "Cakes",
    name: "Baby Shower Cake",
    desc: "Sweet and adorable designs to celebrate your new arrival",
    price: "Custom",
    tag: "",
    imgs: [babyshowerCakeImg],
  },
  {
    id: 4,
    category: "Cakes",
    name: "Graduation Cake",
    desc: "Celebrate every milestone with a custom creation",
    price: "Custom",
    tag: "",
    imgs: [graduationCakeImg],
  },
  {
    id: 5,
    category: "Cakes",
    name: "Baptism Cake",
    desc: "Delicate and meaningful designs for this special blessing",
    price: "Custom",
    tag: "",
    imgs: [baptismCake1, baptismCake2],
  },
  {
    id: 6,
    category: "Cakes",
    name: "Bridal Shower Cake",
    desc: "Beautiful designs to kick off the celebration",
    price: "Custom",
    tag: "",
    imgs: [bridalshowerCake1, bridalshowerCake2],
  },
  {
    id: 7,
    category: "Cakes",
    name: "Holiday Cake",
    desc: "Festive and fun seasonal designs for every holiday",
    price: "Custom",
    tag: "Seasonal",
    imgs: [holidayCakeImg],
  },
  // 🧁 Cupcakes
  {
    id: 8,
    category: "Cakes",
    name: "Anniversary Cake",
    desc: "Romantic and elegant cakes to celebrate your love",
    price: "Custom",
    tag: "",
    imgs: [anniversaryCakeImg],
  },
  {
    id: 9,
    category: "Cupcakes",
    name: "Individual Cupcakes",
    desc: "Beautifully decorated, perfect for any occasion",
    price: "From $4",
    tag: "",
    imgs: [cupcakesImg],
  },
  // 🥐 Pastries
  {
    id: 10,
    category: "Pastries",
    name: "Fruit Tart & Pastries",
    desc: "Cannolis, cream puffs, fruit tarts — all made fresh daily",
    price: "From $5",
    tag: "",
    imgs: [cannoliImg],
  },
  // 🍪 Cookies
  {
    id: 11,
    category: "Cookies",
    name: "Decorated Cookies",
    desc: "Shortbread & sugar cookies with beautiful custom designs",
    price: "From $3",
    tag: "Custom",
    imgs: [cookiesImg],
  },
  // 🌱 Vegan
  {
    id: 12,
    category: "Vegan",
    name: "Vegan Cake",
    desc: "100% plant-based, just as delicious — no compromise",
    price: "Custom",
    tag: "Vegan 🌱",
    imgs: [veganImg],
  },
];
// {
//   id: 12,
//   name: "Cream Puffs",
//   desc: "Light choux pastry filled with fresh whipped cream",
//   price: "From $5",
//   tag: "",
//   img: creamPuffImg,
//   category: "Pastries",
// },
//   {
//     id: 13,
//     name: "Cannolis",
//     desc: "Crispy shells filled with sweet ricotta cream",
//     price: "From $5",
//     tag: "",
//     img: cannoliImg,
//     category: "Pastries",
//   },
//   // 🍪 Cookies
//   {
//     id: 14,
//     name: "Shortbread Cookies",
//     desc: "Melt-in-your-mouth butter cookies, decorated to order",
//     price: "From $3",
//     tag: "",
//     img: cookiesImg,
//     category: "Cookies",
//   },
//   {
//     id: 15,
//     name: "Sugar Cookies",
//     desc: "Soft, thick & fully decorated with royal icing",
//     price: "From $3",
//     tag: "Custom",
//     img: cookiesImg,
//     category: "Cookies",
//   },
//   // 🌱 Vegan
//   {
//     id: 16,
//     name: "Vegan Cake",
//     desc: "100% plant-based, just as delicious — no compromise",
//     price: "Custom",
//     tag: "Vegan 🌱",
//     img: veganImg,
//     category: "Vegan",
//   },
// ];

const GALLERY_ITEMS = [
  { label: "Golden Croissants", color: "#F4C275", accent: "#7B3FA0" },
  { label: "Sourdough Loaves", color: "#D9A87A", accent: "#8B5E3C" },
  { label: "Seasonal Tarts", color: "#D4826E", accent: "#7E3A2E" },
  { label: "Morning Pastries", color: "#C4B38E", accent: "#7A6240" },
  { label: "Holiday Breads", color: "#B07B5E", accent: "#6E4E39" },
  { label: "Celebration Cakes", color: "#E8C4A0", accent: "#A0714A" },
];

const TESTIMONIALS = [
  {
    name: "Maria S.",
    text: "The sourdough here changed my life. I drive 40 minutes every Saturday morning.",
    stars: 5,
  },
  {
    name: "James T.",
    text: "Best croissants outside of Paris. Flaky, buttery, and made with actual love.",
    stars: 5,
  },
  {
    name: "Priya L.",
    text: "Their seasonal tarts are a work of art. I felt bad eating it. Then I ordered another.",
    stars: 5,
  },
];

function StarRating({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="#7B3FA0">
          <polygon points="7,1 8.8,5.5 13.6,5.9 10,9 11.1,13.7 7,11.1 2.9,13.7 4,9 0.4,5.9 5.2,5.5" />
        </svg>
      ))}
    </div>
  );
}

export default function BakeryLanding() {
  const [activeSection, setActiveSection] = useState("Home");
  const [activeCategory, setActiveCategory] = useState("All");
  const [expandedItem, setExpandedItem] = useState(null);


  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [visibleCards, setVisibleCards] = useState({});

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting)
            setVisibleCards((prev) => ({
              ...prev,
              [e.target.dataset.id]: true,
            }));
        }),
      { threshold: 0.15 }
    );
    document
      .querySelectorAll("[data-id]")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      style={{
        fontFamily: "'Georgia', serif",
        background: "#FDF6EE",
        color: "#2D1040",
        overflowX: "hidden",
      }}
    >
      {/* --- NAV --- */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: scrolled ? "rgba(253,246,238,0.97)" : "transparent",
          backdropFilter: scrolled ? "blur(8px)" : "none",
          borderBottom: scrolled ? "1px solid #C9A8E0" : "none",
          transition: "all 0.3s ease",
          padding: "0 2rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "70px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ fontSize: "1.6rem" }}>🌾</span>
          <span
            style={{
              fontSize: "1.3rem",
              fontWeight: 700,
              letterSpacing: "0.03em",
              color: "#4A2060",
            }}
          >
            Minne Bakery
          </span>
        </div>
        {/* Desktop links */}
        <div
          className="hidden md:flex"
          style={{ display: "flex", gap: "2rem" }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setActiveSection(link)}
              style={{
                fontSize: "0.88rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: activeSection === link ? "#7B3FA0" : "#6B5040",
                textDecoration: "none",
                fontFamily: "sans-serif",
                fontWeight: 500,
                borderBottom:
                  activeSection === link
                    ? "1.5px solid #7B3FA0"
                    : "1.5px solid transparent",
                paddingBottom: "2px",
                transition: "all 0.2s",
              }}
            >
              {link}
            </a>
          ))}
        </div>
        <a
          href="#contact"
          style={{
            background: "#4A2060",
            color: "#FDF6EE",
            padding: "9px 22px",
            borderRadius: "3px",
            textDecoration: "none",
            fontSize: "0.82rem",
            fontFamily: "sans-serif",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            fontWeight: 600,
            transition: "background 0.2s",
          }}
          onMouseEnter={(e) => (e.target.style.background = "#7B3FA0")}
          onMouseLeave={(e) => (e.target.style.background = "#4A2060")}
        >
          Order Now
        </a>
      </nav>

      {/* --- HERO --- */}
      <section
        id="home"
        style={{
          minHeight: "100vh",
          position: "relative",
          display: "flex",
          alignItems: "center",
          background:
            "linear-gradient(135deg, #FDF6EE 0%, #F5E4CC 50%, #EDD4A8 100%)",
          overflow: "hidden",
        }}
      >
        {/* Decorative wheat circles */}
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              width: `${400 + i * 180}px`,
              height: `${400 + i * 180}px`,
              borderRadius: "50%",
              border: `1px solid rgba(193,127,52,${0.12 - i * 0.03})`,
              top: "50%",
              left: "55%",
              transform: "translate(-50%, -50%)",
              pointerEvents: "none",
            }}
          />
        ))}

        {/* Big decorative bread shape */}
        <div
          style={{
            position: "absolute",
            right: "-5%",
            top: "10%",
            width: "520px",
            height: "520px",
            background:
              "radial-gradient(ellipse at 40% 40%, #E8C080 0%, #7B3FA0 60%, #8B5E3C 100%)",
            borderRadius: "50% 60% 55% 50% / 55% 50% 60% 50%",
            opacity: 0.18,
          }}
        />

        <div
          style={{
            maxWidth: "680px",
            padding: "120px 3rem 4rem",
            position: "relative",
            zIndex: 1,
          }}
        >
          <p
            style={{
              fontSize: "0.8rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#7B3FA0",
              fontFamily: "sans-serif",
              fontWeight: 600,
              marginBottom: "1.5rem",
            }}
          >
            ✦ Minne Bakery ✦
          </p>
          <h1
            style={{
              fontSize: "clamp(3rem, 7vw, 5.5rem)",
              fontWeight: 900,
              lineHeight: 1.05,
              color: "#2D1040",
              marginBottom: "1.5rem",
              letterSpacing: "-0.02em",
            }}
          >
            Baked with
            <br />
            <span style={{ color: "#7B3FA0", fontStyle: "italic" }}>
              patience
            </span>
            <br />
            and love.
          </h1>
          <p
            style={{
              fontSize: "1.1rem",
              color: "#6B4080",
              lineHeight: 1.8,
              fontFamily: "sans-serif",
              maxWidth: "480px",
              marginBottom: "2.5rem",
            }}
          >
            Every loaf, croissant, and pastry at Minne Bakery is made by hand —
            using heritage grains, slow fermentation, and recipes passed down
            through three generations.
          </p>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <a
              href="#menu"
              style={{
                background: "#4A2060",
                color: "#FDF6EE",
                padding: "14px 34px",
                borderRadius: "3px",
                textDecoration: "none",
                fontSize: "0.85rem",
                fontFamily: "sans-serif",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                fontWeight: 700,
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "#7B3FA0")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "#4A2060")
              }
            >
              Explore Our Menu
            </a>
            <a
              href="#about"
              style={{
                color: "#4A2060",
                padding: "14px 34px",
                border: "1.5px solid #7B3FA0",
                borderRadius: "3px",
                textDecoration: "none",
                fontSize: "0.85rem",
                fontFamily: "sans-serif",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                fontWeight: 600,
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#7B3FA0";
                e.currentTarget.style.color = "#fff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "#4A2060";
              }}
            >
              Our Story
            </a>
          </div>

          {/* Social proof row */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1.5rem",
              marginTop: "3rem",
              paddingTop: "2rem",
              borderTop: "1px solid #C9A8E0",
            }}
          >
            <div>
              <p
                style={{
                  fontSize: "1.5rem",
                  fontWeight: 900,
                  color: "#4A2060",
                  margin: 0,
                }}
              >
                4.9★
              </p>
              <p
                style={{
                  fontSize: "0.75rem",
                  color: "#9A70B0",
                  fontFamily: "sans-serif",
                  margin: 0,
                }}
              >
                1,200+ reviews
              </p>
            </div>
            <div
              style={{ width: "1px", height: "36px", background: "#C9A8E0" }}
            />
            <div>
              <p
                style={{
                  fontSize: "1.5rem",
                  fontWeight: 900,
                  color: "#4A2060",
                  margin: 0,
                }}
              >
                35+
              </p>
              <p
                style={{
                  fontSize: "0.75rem",
                  color: "#9A70B0",
                  fontFamily: "sans-serif",
                  margin: 0,
                }}
              >
                years baking
              </p>
            </div>
            <div
              style={{ width: "1px", height: "36px", background: "#C9A8E0" }}
            />
            <div>
              <p
                style={{
                  fontSize: "1.5rem",
                  fontWeight: 900,
                  color: "#4A2060",
                  margin: 0,
                }}
              >
                100%
              </p>
              <p
                style={{
                  fontSize: "0.75rem",
                  color: "#9A70B0",
                  fontFamily: "sans-serif",
                  margin: 0,
                }}
              >
                natural ingredients
              </p>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          style={{
            position: "absolute",
            bottom: "2.5rem",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "6px",
            color: "#7B3FA0",
          }}
        >
          <span
            style={{
              fontSize: "0.7rem",
              fontFamily: "sans-serif",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            Scroll
          </span>
          <svg
            width="16"
            height="24"
            viewBox="0 0 16 24"
            fill="none"
            stroke="#7B3FA0"
            strokeWidth="1.5"
          >
            <rect x="1" y="1" width="14" height="22" rx="7" />
            <circle cx="8" cy="7" r="2" fill="#7B3FA0">
              <animate
                attributeName="cy"
                values="7;15;7"
                dur="1.8s"
                repeatCount="indefinite"
              />
            </circle>
          </svg>
        </div>
      </section>

      {/* --- MARQUEE STRIP --- */}
      <div
        style={{
          background: "#4A2060",
          color: "#F5E4CC",
          padding: "14px 0",
          overflow: "hidden",
          whiteSpace: "nowrap",
        }}
      >
        <div
          style={{
            display: "inline-block",
            animation: "marquee 18s linear infinite",
          }}
        >
          {[...Array(4)].map((_, i) => (
            <span
              key={i}
              style={{
                fontFamily: "sans-serif",
                fontSize: "0.8rem",
                letterSpacing: "0.12em",
                marginRight: "4rem",
              }}
            >
              🌾 STONE-MILLED GRAINS &nbsp;✦&nbsp; SLOW FERMENTATION
              &nbsp;✦&nbsp; NO PRESERVATIVES &nbsp;✦&nbsp; OPEN DAILY 7AM–6PM
              &nbsp;✦&nbsp;
            </span>
          ))}
        </div>
        <style>{`@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
      </div>

      {/* --- MENU SECTION --- */}
      <section
        id="menu"
        style={{ padding: "6rem 2rem", maxWidth: "1100px", margin: "0 auto" }}
      >
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <p
            style={{
              fontSize: "0.75rem",
              letterSpacing: "0.18em",
              color: "#7B3FA0",
              textTransform: "uppercase",
              fontFamily: "sans-serif",
              fontWeight: 600,
            }}
          >
            ✦ Fresh Daily ✦
          </p>
          <h2
            style={{
              fontSize: "clamp(2.2rem, 5vw, 3.5rem)",
              fontWeight: 900,
              color: "#2D1040",
              margin: "0.5rem 0 1rem",
              letterSpacing: "-0.01em",
            }}
          >
            Today's Selection
          </h2>
          <p
            style={{
              color: "#6B4080",
              fontFamily: "sans-serif",
              fontSize: "1rem",
              maxWidth: "480px",
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            Our menu changes with the seasons. What you see today was made this
            morning, and sold out by noon.
          </p>
        </div>
        {/* Category Tabs */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.75rem",
            justifyContent: "center",
            marginBottom: "3rem",
          }}
        >
          {["All", "Cakes", "Cupcakes", "Pastries", "Cookies", "Vegan"].map(
            (cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: "10px 24px",
                  borderRadius: "50px",
                  border:
                    activeCategory === cat
                      ? "2px solid #7B3FA0"
                      : "1.5px solid #C9A8E0",
                  background:
                    activeCategory === cat ? "#7B3FA0" : "transparent",
                  color: activeCategory === cat ? "#fff" : "#7B3FA0",
                  fontFamily: "sans-serif",
                  fontWeight: 600,
                  fontSize: "0.85rem",
                  letterSpacing: "0.06em",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  if (activeCategory !== cat) {
                    e.currentTarget.style.background = "#F3EAF9";
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeCategory !== cat) {
                    e.currentTarget.style.background = "transparent";
                  }
                }}
              >
                {cat}
              </button>
            )
          )}
        </div>
        {MENU_ITEMS.filter(
          (item) => activeCategory === "All" || item.category === activeCategory
        ).map((item, i) => (
          <div
            key={item.id}
            data-id={`menu-${item.id}`}
            onClick={() =>
              setExpandedItem(expandedItem === item.id ? null : item.id)
            }
            style={{
              display: "flex",
              alignItems: "center",
              gap: "2rem",
              marginBottom: "2.5rem",
              background: "#FAF5FF",
              borderRadius: "10px",
              border: "1px solid #C9A8E0",
              padding: "1.5rem",
              boxShadow: visibleCards[`menu-${item.id}`]
                ? "0 4px 24px rgba(123,63,160,0.08)"
                : "none",
              opacity: visibleCards[`menu-${item.id}`] ? 1 : 0,
              transform: visibleCards[`menu-${item.id}`]
                ? "translateY(0)"
                : "translateY(40px)",
              transition: "all 0.6s cubic-bezier(.4,1.2,.4,1)",
              transitionDelay: `${i * 60}ms`,
            }}
          >
            <img
              src={item.imgs[0]}
              alt={item.name}
              style={{
                width: "110px",
                height: "110px",
                objectFit: "cover",
                borderRadius: "8px",
                border: "2px solid #E8C4A0",
                background: "#fff",
                flexShrink: 0,
              }}
            />
            <div style={{ flex: 1 }}>
              <div
                style={{ display: "flex", alignItems: "center", gap: "0.7rem" }}
              >
                <h3
                  style={{
                    margin: 0,
                    fontSize: "1.25rem",
                    fontWeight: 800,
                    color: "#4A2060",
                  }}
                >
                  {item.name}
                </h3>
                {item.tag && (
                  <span
                    style={{
                      background: "#7B3FA0",
                      color: "#fff",
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      borderRadius: "12px",
                      padding: "2px 10px",
                      marginLeft: "0.5rem",
                      fontFamily: "sans-serif",
                      letterSpacing: "0.06em",
                    }}
                  >
                    {item.tag}
                  </span>
                )}
              </div>
              <p
                style={{
                  margin: "7px 0 0",
                  color: "#6B4080",
                  fontFamily: "sans-serif",
                  fontSize: "0.98rem",
                  lineHeight: 1.5,
                }}
              >
                {item.desc}
              </p>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: "1rem",
                marginBottom: "0.75rem",
              }}
            >
              <span
                style={{
                  fontSize: "1.3rem",
                  fontWeight: 900,
                  color: "#4A2060",
                }}
              >
                {item.price}
              </span>
              {item.imgs && item.imgs.length > 1 && (
                <button
                  onClick={() =>
                    setExpandedItem(expandedItem === item.id ? null : item.id)
                  }
                  style={{
                    background: "transparent",
                    border: "1.5px solid #7B3FA0",
                    color: "#7B3FA0",
                    padding: "7px 18px",
                    borderRadius: "3px",
                    fontSize: "0.75rem",
                    fontFamily: "sans-serif",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#7B3FA0";
                    e.currentTarget.style.color = "#fff";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.color = "#7B3FA0";
                  }}
                >
                  {expandedItem === item.id ? "▲ Hide" : "▼ See All"}
                </button>
              )}
            </div>
            {expandedItem === item.id && (
              <div
                style={{
                  marginTop: "1rem",
                  borderTop: "1px solid #C9A8E0",
                  paddingTop: "1rem",
                }}
              >
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fill, minmax(120px, 1fr))",
                    gap: "0.75rem",
                    marginBottom: "1rem",
                  }}
                >
                  {item.imgs.map((photo, idx) => (
                    <div
                      key={idx}
                      style={{
                        height: "120px",
                        borderRadius: "6px",
                        overflow: "hidden",
                      }}
                    >
                      <img
                        src={photo}
                        alt={`${item.name} ${idx + 1}`}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          transition: "transform 0.3s ease",
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.transform = "scale(1.08)")
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.transform = "scale(1)")
                        }
                      />
                    </div>
                  ))}
                </div>

                <a
                  href="#contact"
                  onClick={() => setExpandedItem(null)}
                  style={{
                    display: "block",
                    textAlign: "center",
                    background: "#4A2060",
                    color: "#fff",
                    padding: "12px",
                    borderRadius: "4px",
                    textDecoration: "none",
                    fontSize: "0.85rem",
                    fontFamily: "sans-serif",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    transition: "background 0.2s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = "#7B3FA0")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "#4A2060")
                  }
                >
                  Order This Cake →
                </a>
              </div>
            )}
          </div>
        ))}
      </section>

      {/* --- ABOUT SECTION --- */}
      <section
        id="about"
        style={{
          background: "#2D1040",
          color: "#FDF6EE",
          padding: "7rem 2rem",
        }}
      >
        <div
          style={{
            maxWidth: "1000px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "5rem",
            alignItems: "center",
          }}
        >
          {/* Left side: decorative */}
          <div style={{ position: "relative" }}>
            <div
              style={{
                width: "100%",
                paddingBottom: "110%",
                position: "relative",
                background: "#3D1858",
                borderRadius: "60% 40% 50% 40% / 40% 50% 50% 60%",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: "15%",
                  background:
                    "radial-gradient(ellipse at 35% 35%, #7B3FA0 0%,rgb(126, 60, 139) 100%)",
                  borderRadius: "50%",
                  opacity: 0.4,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "7rem",
                }}
              >
                🌾
              </div>
            </div>
            {/* floating badge */}
            <div
              style={{
                position: "absolute",
                bottom: "-1.5rem",
                right: "-1.5rem",
                background: "#7B3FA0",
                borderRadius: "50%",
                width: "110px",
                height: "110px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span
                style={{
                  fontSize: "1.6rem",
                  fontWeight: 900,
                  color: "#FDF6EE",
                }}
              >
                35
              </span>
              <span
                style={{
                  fontSize: "0.65rem",
                  fontFamily: "sans-serif",
                  color: "#FDF0DC",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  textAlign: "center",
                }}
              >
                Years
                <br />
                Baking
              </span>
            </div>
          </div>

          {/* Right side: text */}
          <div
            data-id="about-text"
            style={{
              transition: "all 0.6s ease",
              transform: visibleCards["about-text"]
                ? "translateX(0)"
                : "translateX(40px)",
              opacity: visibleCards["about-text"] ? 1 : 0,
            }}
          >
            <p
              style={{
                fontSize: "0.75rem",
                letterSpacing: "0.18em",
                color: "#7B3FA0",
                textTransform: "uppercase",
                fontFamily: "sans-serif",
                fontWeight: 600,
                marginBottom: "1rem",
              }}
            >
              ✦ Our Story ✦
            </p>
            <h2
              style={{
                fontSize: "clamp(2rem, 4vw, 3rem)",
                fontWeight: 900,
                margin: "0 0 1.5rem",
                lineHeight: 1.1,
                letterSpacing: "-0.01em",
              }}
            >
              Three generations of
              <br />
              <span style={{ color: "#7B3FA0", fontStyle: "italic" }}>
                honest bread.
              </span>
            </h2>
            <p
              style={{
                fontFamily: "sans-serif",
                lineHeight: 1.85,
                color: "#C9B49A",
                fontSize: "0.95rem",
                marginBottom: "1.25rem",
              }}
            >
              Minne Bakery was started by Céleste Mercier in 1987 with a
              wood-fired oven, a bag of stone-milled rye, and an unshakeable
              belief that bread should take time.
            </p>
            <p
              style={{
                fontFamily: "sans-serif",
                lineHeight: 1.85,
                color: "#C9B49A",
                fontSize: "0.95rem",
                marginBottom: "2rem",
              }}
            >
              Today, her grandchildren run the bakery using the same recipes,
              the same slow fermentation, and the same philosophy: no shortcuts,
              no preservatives, no compromise.
            </p>
            <div
              style={{
                display: "flex",
                gap: "2rem",
                paddingTop: "1.5rem",
                borderTop: "1px solid #3D1858",
              }}
            >
              {[
                ["Heritage Grains", "Sourced from local mills"],
                ["Wild Yeast", "Our starter is 30 years old"],
                ["Hand Shaped", "Every single loaf"],
              ].map(([title, sub]) => (
                <div key={title}>
                  <p
                    style={{
                      fontWeight: 700,
                      color: "#FDF6EE",
                      margin: "0 0 3px",
                      fontSize: "0.9rem",
                    }}
                  >
                    {title}
                  </p>
                  <p
                    style={{
                      fontFamily: "sans-serif",
                      color: "#9A70B0",
                      margin: 0,
                      fontSize: "0.78rem",
                    }}
                  >
                    {sub}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- GALLERY SECTION --- */}
      <section
        id="gallery"
        style={{ padding: "6rem 2rem", maxWidth: "1100px", margin: "0 auto" }}
      >
        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <p
            style={{
              fontSize: "0.75rem",
              letterSpacing: "0.18em",
              color: "#7B3FA0",
              textTransform: "uppercase",
              fontFamily: "sans-serif",
              fontWeight: 600,
            }}
          >
            ✦ From Our Oven ✦
          </p>
          <h2
            style={{
              fontSize: "clamp(2rem, 5vw, 3.2rem)",
              fontWeight: 900,
              color: "#2D1040",
              margin: "0.5rem 0",
              letterSpacing: "-0.01em",
            }}
          >
            Made Every Morning
          </h2>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1rem",
          }}
        >
          {GALLERY_ITEMS.map((item, i) => (
            <div
              key={i}
              data-id={`gallery-${i}`}
              style={{
                aspectRatio: i === 0 || i === 5 ? "1 / 1.3" : "1 / 1",
                background: `radial-gradient(ellipse at 35% 35%, ${item.color} 0%, ${item.accent} 100%)`,
                borderRadius: "6px",
                display: "flex",
                alignItems: "flex-end",
                padding: "1rem",
                position: "relative",
                overflow: "hidden",
                cursor: "pointer",
                transition: "all 0.5s ease",
                transform: visibleCards[`gallery-${i}`]
                  ? "scale(1)"
                  : "scale(0.95)",
                opacity: visibleCards[`gallery-${i}`] ? 1 : 0,
                transitionDelay: `${i * 80}ms`,
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "scale(1.03)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 60%)",
                }}
              />
              <p
                style={{
                  position: "relative",
                  color: "#FFF8EE",
                  fontFamily: "sans-serif",
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  margin: 0,
                }}
              >
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* --- TESTIMONIALS --- */}
      <section style={{ background: "#F3EAF9", padding: "6rem 2rem" }}>
        <div
          style={{ maxWidth: "1100px", margin: "0 auto", textAlign: "center" }}
        >
          <p
            style={{
              fontSize: "0.75rem",
              letterSpacing: "0.18em",
              color: "#7B3FA0",
              textTransform: "uppercase",
              fontFamily: "sans-serif",
              fontWeight: 600,
            }}
          >
            ✦ Reviews ✦
          </p>
          <h2
            style={{
              fontSize: "clamp(2rem, 5vw, 3rem)",
              fontWeight: 900,
              color: "#2D1040",
              margin: "0.5rem 0 3rem",
              letterSpacing: "-0.01em",
            }}
          >
            What our community says
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {TESTIMONIALS.map((t, i) => (
              <div
                key={i}
                data-id={`review-${i}`}
                style={{
                  background: "#FAF5FF",
                  borderRadius: "8px",
                  border: "1px solid #C9A8E0",
                  padding: "2rem 1.75rem",
                  textAlign: "left",
                  transition: "all 0.5s ease",
                  transform: visibleCards[`review-${i}`]
                    ? "translateY(0)"
                    : "translateY(30px)",
                  opacity: visibleCards[`review-${i}`] ? 1 : 0,
                  transitionDelay: `${i * 100}ms`,
                }}
              >
                <StarRating count={t.stars} />
                <p
                  style={{
                    fontStyle: "italic",
                    fontSize: "1rem",
                    lineHeight: 1.75,
                    color: "#3D1858",
                    margin: "1rem 0",
                  }}
                >
                  "{t.text}"
                </p>
                <p
                  style={{
                    fontFamily: "sans-serif",
                    fontWeight: 700,
                    fontSize: "0.85rem",
                    color: "#9A70B0",
                    margin: 0,
                  }}
                >
                  — {t.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CONTACT / ORDER SECTION --- */}
      <section
        id="contact"
        style={{ padding: "7rem 2rem", maxWidth: "900px", margin: "0 auto" }}
      >
        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <p
            style={{
              fontSize: "0.75rem",
              letterSpacing: "0.18em",
              color: "#7B3FA0",
              textTransform: "uppercase",
              fontFamily: "sans-serif",
              fontWeight: 600,
            }}
          >
            ✦ Visit Us ✦
          </p>
          <h2
            style={{
              fontSize: "clamp(2rem, 5vw, 3rem)",
              fontWeight: 900,
              color: "#2D1040",
              margin: "0.5rem 0 1rem",
              letterSpacing: "-0.01em",
            }}
          >
            Come say hello.
          </h2>
          <p
            style={{
              color: "#6B4080",
              fontFamily: "sans-serif",
              fontSize: "1rem",
              lineHeight: 1.7,
            }}
          >
            We're open every day from 7am to 6pm. We usually sell out by noon —
            arrive early.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "2rem",
          }}
        >
          {/* Info card */}
          <div
            style={{
              background: "#FAF5FF",
              border: "1px solid #C9A8E0",
              borderRadius: "8px",
              padding: "2rem",
            }}
          >
            {[
              ["📍", "Location", "14 Rue de la Paix, Paris"],
              ["🕖", "Hours", "Mon–Sun · 7:00 AM – 6:00 PM"],
              ["📞", "Phone", "+1 (555) 234-5678"],
              ["📧", "Email", "hello@lamiche.com"],
            ].map(([icon, label, value]) => (
              <div
                key={label}
                style={{ display: "flex", gap: "1rem", marginBottom: "1.5rem" }}
              >
                <span style={{ fontSize: "1.2rem" }}>{icon}</span>
                <div>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "0.7rem",
                      fontFamily: "sans-serif",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "#7B3FA0",
                      fontWeight: 700,
                    }}
                  >
                    {label}
                  </p>
                  <p
                    style={{
                      margin: "3px 0 0",
                      fontFamily: "sans-serif",
                      color: "#3D1858",
                      fontSize: "0.9rem",
                    }}
                  >
                    {value}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Contact form */}
          <div
            style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
          >
            <input
              placeholder="Your name"
              style={{
                padding: "13px 16px",
                border: "1px solid #C9A8E0",
                borderRadius: "4px",
                fontFamily: "sans-serif",
                fontSize: "0.9rem",
                background: "#FAF5FF",
                color: "#2D1040",
                outline: "none",
              }}
            />
            <input
              placeholder="Email address"
              style={{
                padding: "13px 16px",
                border: "1px solid #C9A8E0",
                borderRadius: "4px",
                fontFamily: "sans-serif",
                fontSize: "0.9rem",
                background: "#FAF5FF",
                color: "#2D1040",
                outline: "none",
              }}
            />
            <textarea
              placeholder="Pre-order request or message…"
              rows={4}
              style={{
                padding: "13px 16px",
                border: "1px solid #C9A8E0",
                borderRadius: "4px",
                fontFamily: "sans-serif",
                fontSize: "0.9rem",
                background: "#FAF5FF",
                color: "#2D1040",
                outline: "none",
                resize: "vertical",
              }}
            />
            <button
              style={{
                background: "#4A2060",
                color: "#FDF6EE",
                padding: "14px",
                border: "none",
                borderRadius: "4px",
                fontSize: "0.85rem",
                fontFamily: "sans-serif",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                cursor: "pointer",
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "#7B3FA0")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "#4A2060")
              }
            >
              Send Message
            </button>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer
        style={{
          background: "#2D1040",
          color: "#9A70B0",
          padding: "2.5rem 2rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1rem",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ fontSize: "1.3rem" }}>🌾</span>
          <span
            style={{ color: "#F5E4CC", fontWeight: 700, fontSize: "1.1rem" }}
          >
            Minne Bakery
          </span>
        </div>
        <p style={{ fontFamily: "sans-serif", fontSize: "0.8rem", margin: 0 }}>
          © 2026 Minne Bakery Bakery · All rights reserved
        </p>
        <div
          style={{
            display: "flex",
            gap: "1.5rem",
            fontFamily: "sans-serif",
            fontSize: "0.8rem",
          }}
        >
          {["Instagram", "Facebook", "Pinterest"].map((s) => (
            <a
              key={s}
              href="#"
              style={{ color: "#9A70B0", textDecoration: "none" }}
              onMouseEnter={(e) => (e.target.style.color = "#7B3FA0")}
              onMouseLeave={(e) => (e.target.style.color = "#9A70B0")}
            >
              {s}
            </a>
          ))}
        </div>
      </footer>
    </div>
  );
}
