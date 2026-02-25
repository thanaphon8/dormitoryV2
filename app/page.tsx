"use client";

import { useState } from "react";
import Image from "next/image";

const hotels = [
  {
    id: 1,
    name: "The Azure Retreat",
    location: "เชียงใหม่, ไทย",
    price: 2400,
    rating: 4.9,
    reviews: 312,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    tag: "Best Seller",
  },
  {
    id: 2,
    name: "Serenity Pool Villa",
    location: "ภูเก็ต, ไทย",
    price: 5800,
    rating: 4.8,
    reviews: 198,
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
    tag: "Luxury",
  },
  {
    id: 3,
    name: "Urban Loft Bangkok",
    location: "กรุงเทพฯ, ไทย",
    price: 1800,
    rating: 4.7,
    reviews: 540,
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80",
    tag: "City View",
  },
  {
    id: 4,
    name: "Koh Samui Paradise",
    location: "เกาะสมุย, ไทย",
    price: 3900,
    rating: 4.6,
    reviews: 267,
    image: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800&q=80",
    tag: "Beachfront",
  },
];

const amenityIcons: Record<string, string> = {
  "WiFi ฟรี": "📶",
  "สระว่ายน้ำ": "🏊",
  "สปา": "💆",
  "ร้านอาหาร": "🍽️",
  "ฟิตเนส": "🏋️",
  "บริการรับ-ส่ง": "🚗",
};

export default function Home() {
  const [location, setLocation] = useState("");
  const [checkin, setCheckin] = useState("");
  const [checkout, setCheckout] = useState("");
  const [guests, setGuests] = useState(2);
  const [activeNav, setActiveNav] = useState("home");

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white font-sans overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:wght@300;400;500&display=swap');
        
        * { box-sizing: border-box; margin: 0; padding: 0; }
        
        body { background: #0a0a0f; }

        .font-display { font-family: 'Playfair Display', serif; }
        .font-body { font-family: 'DM Sans', sans-serif; }

        .hero-bg {
          background: radial-gradient(ellipse at 70% 50%, rgba(212,175,55,0.12) 0%, transparent 60%),
                      radial-gradient(ellipse at 20% 80%, rgba(139,90,43,0.08) 0%, transparent 50%),
                      #0a0a0f;
        }

        .gold { color: #D4AF37; }
        .gold-bg { background: #D4AF37; }
        .gold-border { border-color: #D4AF37; }

        .search-card {
          background: rgba(255,255,255,0.05);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(212,175,55,0.2);
          border-radius: 20px;
        }

        .hotel-card {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 16px;
          overflow: hidden;
          transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
        }
        .hotel-card:hover {
          transform: translateY(-6px);
          border-color: rgba(212,175,55,0.4);
          box-shadow: 0 20px 40px rgba(0,0,0,0.4);
        }

        .tag {
          background: rgba(212,175,55,0.15);
          color: #D4AF37;
          border: 1px solid rgba(212,175,55,0.3);
          padding: 3px 10px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.5px;
        }

        .btn-primary {
          background: linear-gradient(135deg, #D4AF37, #B8960C);
          color: #0a0a0f;
          border: none;
          border-radius: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: opacity 0.2s, transform 0.2s;
        }
        .btn-primary:hover { opacity: 0.9; transform: scale(1.02); }

        .input-field {
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 12px;
          color: white;
          transition: border-color 0.2s;
          outline: none;
          width: 100%;
          font-family: 'DM Sans', sans-serif;
        }
        .input-field:focus { border-color: rgba(212,175,55,0.5); }
        .input-field::placeholder { color: rgba(255,255,255,0.35); }

        .nav-link {
          color: rgba(255,255,255,0.6);
          cursor: pointer;
          font-size: 14px;
          transition: color 0.2s;
          font-family: 'DM Sans', sans-serif;
        }
        .nav-link:hover, .nav-link.active { color: #D4AF37; }

        .amenity-chip {
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 8px;
          padding: 6px 12px;
          font-size: 13px;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .divider {
          width: 1px;
          height: 40px;
          background: rgba(255,255,255,0.1);
        }

        .star { color: #F5C842; }

        .floating-stat {
          background: rgba(255,255,255,0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 14px;
          padding: 16px 20px;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-up { animation: fadeUp 0.7s ease forwards; }
        .delay-1 { animation-delay: 0.1s; opacity: 0; }
        .delay-2 { animation-delay: 0.2s; opacity: 0; }
        .delay-3 { animation-delay: 0.3s; opacity: 0; }
        .delay-4 { animation-delay: 0.4s; opacity: 0; }

        .section-label {
          font-size: 12px;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: #D4AF37;
          font-family: 'DM Sans', sans-serif;
          font-weight: 500;
        }

        select option { background: #1a1a2e; color: white; }

        .image-overlay {
          background: linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%);
        }
      `}</style>

      {/* Navbar */}
      <nav className="font-body" style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: "rgba(10,10,15,0.85)", backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        padding: "0 40px", height: "68px",
        display: "flex", alignItems: "center", justifyContent: "space-between"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ fontSize: "22px" }}>🏨</span>
          <span className="font-display" style={{ fontSize: "20px", fontWeight: 700, letterSpacing: "-0.5px" }}>
            <span className="gold">Luxe</span>Stay
          </span>
        </div>
        <div style={{ display: "flex", gap: "32px", alignItems: "center" }}>
          {["home", "explore", "deals", "about"].map(item => (
            <span
              key={item}
              className={`nav-link ${activeNav === item ? "active" : ""}`}
              onClick={() => setActiveNav(item)}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </span>
          ))}
        </div>
        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <button style={{
            background: "transparent", border: "1px solid rgba(212,175,55,0.3)",
            color: "#D4AF37", borderRadius: "10px", padding: "8px 20px",
            cursor: "pointer", fontSize: "14px", fontFamily: "'DM Sans', sans-serif", fontWeight: 500
          }}>
            เข้าสู่ระบบ
          </button>
          <button className="btn-primary" style={{ padding: "8px 20px", fontSize: "14px", borderRadius: "10px" }}>
            สมัครสมาชิก
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero-bg" style={{ paddingTop: "140px", paddingBottom: "80px", paddingLeft: "40px", paddingRight: "40px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px", alignItems: "center" }}>
            
            {/* Left */}
            <div>
              <div className="section-label animate-fade-up" style={{ marginBottom: "20px" }}>
                ✦ ค้นพบที่พักในฝันของคุณ
              </div>
              <h1 className="font-display animate-fade-up delay-1" style={{
                fontSize: "64px", lineHeight: "1.1", fontWeight: 900,
                letterSpacing: "-2px", marginBottom: "24px"
              }}>
                จองที่พัก<br />
                <span className="gold">หรูหรา</span><br />
                ทั่วไทย
              </h1>
              <p className="font-body animate-fade-up delay-2" style={{
                color: "rgba(255,255,255,0.55)", fontSize: "17px",
                lineHeight: "1.7", marginBottom: "40px", maxWidth: "400px"
              }}>
                ค้นหาและจองที่พักระดับพรีเมียมกว่า 5,000 แห่งทั่วประเทศไทย ในราคาที่ดีที่สุด
              </p>

              {/* Stats */}
              <div className="animate-fade-up delay-3" style={{ display: "flex", gap: "20px" }}>
                {[
                  { n: "5,000+", l: "ที่พัก" },
                  { n: "200K+", l: "ผู้ใช้งาน" },
                  { n: "4.9★", l: "คะแนนเฉลี่ย" },
                ].map(s => (
                  <div key={s.n} className="floating-stat" style={{ textAlign: "center", minWidth: "90px" }}>
                    <div className="font-display gold" style={{ fontSize: "22px", fontWeight: 700 }}>{s.n}</div>
                    <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)", marginTop: "2px" }}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right - Hero Image */}
            <div className="animate-fade-up delay-2" style={{ position: "relative" }}>
              <div style={{
                borderRadius: "24px", overflow: "hidden", height: "480px", position: "relative",
                border: "1px solid rgba(212,175,55,0.2)"
              }}>
                <img
                  src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=900&q=80"
                  alt="Luxury Hotel"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <div className="image-overlay" style={{ position: "absolute", inset: 0 }} />
                <div style={{
                  position: "absolute", bottom: "24px", left: "24px", right: "24px",
                  background: "rgba(10,10,15,0.7)", backdropFilter: "blur(12px)",
                  borderRadius: "14px", padding: "16px 20px",
                  border: "1px solid rgba(212,175,55,0.2)"
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <div className="font-display" style={{ fontSize: "16px", fontWeight: 700 }}>The Grand Palace Hotel</div>
                      <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.5)", marginTop: "2px" }}>กรุงเทพฯ • ⭐ 4.9</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div className="gold font-display" style={{ fontSize: "20px", fontWeight: 700 }}>฿3,500</div>
                      <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.4)" }}>/ คืน</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Search Card */}
          <div className="search-card animate-fade-up delay-4" style={{ marginTop: "48px", padding: "28px 32px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr auto 1fr auto 1fr auto", gap: "0", alignItems: "center" }}>
              
              <div>
                <label style={{ fontSize: "11px", color: "#D4AF37", letterSpacing: "1px", textTransform: "uppercase", display: "block", marginBottom: "8px" }}>
                  📍 สถานที่
                </label>
                <input
                  className="input-field"
                  type="text"
                  placeholder="ค้นหาจังหวัด / รีสอร์ท"
                  value={location}
                  onChange={e => setLocation(e.target.value)}
                  style={{ padding: "10px 14px", fontSize: "15px" }}
                />
              </div>

              <div className="divider" style={{ margin: "0 20px", marginTop: "20px" }} />

              <div>
                <label style={{ fontSize: "11px", color: "#D4AF37", letterSpacing: "1px", textTransform: "uppercase", display: "block", marginBottom: "8px" }}>
                  📅 เช็คอิน
                </label>
                <input
                  className="input-field"
                  type="date"
                  value={checkin}
                  onChange={e => setCheckin(e.target.value)}
                  style={{ padding: "10px 14px", fontSize: "15px", colorScheme: "dark" }}
                />
              </div>

              <div className="divider" style={{ margin: "0 20px", marginTop: "20px" }} />

              <div>
                <label style={{ fontSize: "11px", color: "#D4AF37", letterSpacing: "1px", textTransform: "uppercase", display: "block", marginBottom: "8px" }}>
                  📅 เช็คเอาท์
                </label>
                <input
                  className="input-field"
                  type="date"
                  value={checkout}
                  onChange={e => setCheckout(e.target.value)}
                  style={{ padding: "10px 14px", fontSize: "15px", colorScheme: "dark" }}
                />
              </div>

              <div className="divider" style={{ margin: "0 20px", marginTop: "20px" }} />

              <div>
                <label style={{ fontSize: "11px", color: "#D4AF37", letterSpacing: "1px", textTransform: "uppercase", display: "block", marginBottom: "8px" }}>
                  👥 จำนวนผู้เข้าพัก
                </label>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <button onClick={() => setGuests(Math.max(1, guests - 1))} style={{
                    background: "rgba(212,175,55,0.15)", border: "1px solid rgba(212,175,55,0.3)",
                    color: "#D4AF37", width: "32px", height: "32px", borderRadius: "8px",
                    cursor: "pointer", fontSize: "18px", display: "flex", alignItems: "center", justifyContent: "center"
                  }}>−</button>
                  <span style={{ fontSize: "18px", fontWeight: 600, minWidth: "24px", textAlign: "center" }}>{guests}</span>
                  <button onClick={() => setGuests(guests + 1)} style={{
                    background: "rgba(212,175,55,0.15)", border: "1px solid rgba(212,175,55,0.3)",
                    color: "#D4AF37", width: "32px", height: "32px", borderRadius: "8px",
                    cursor: "pointer", fontSize: "18px", display: "flex", alignItems: "center", justifyContent: "center"
                  }}>+</button>
                </div>
              </div>

              <div style={{ paddingLeft: "20px", marginTop: "20px" }}>
                <button className="btn-primary" style={{
                  padding: "14px 32px", fontSize: "15px", borderRadius: "12px",
                  whiteSpace: "nowrap", fontFamily: "'DM Sans', sans-serif"
                }}>
                  🔍 ค้นหา
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section style={{ padding: "20px 40px 60px", maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
          {Object.entries(amenityIcons).map(([name, icon]) => (
            <div key={name} className="amenity-chip font-body" style={{ color: "rgba(255,255,255,0.6)" }}>
              <span>{icon}</span> {name}
            </div>
          ))}
        </div>
      </section>

      {/* Hotel Listings */}
      <section style={{ padding: "20px 40px 80px", maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "40px" }}>
          <div>
            <div className="section-label" style={{ marginBottom: "10px" }}>✦ ที่พักแนะนำ</div>
            <h2 className="font-display" style={{ fontSize: "40px", fontWeight: 700, letterSpacing: "-1px" }}>
              ยอดนิยมขณะนี้
            </h2>
          </div>
          <div style={{ display: "flex", gap: "10px" }}>
            {["ราคา ↑", "ราคา ↓", "คะแนน"].map(s => (
              <button key={s} className="font-body" style={{
                background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                color: "rgba(255,255,255,0.7)", borderRadius: "10px", padding: "8px 16px",
                cursor: "pointer", fontSize: "13px", transition: "all 0.2s"
              }}>{s}</button>
            ))}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px" }}>
          {hotels.map(hotel => (
            <div key={hotel.id} className="hotel-card">
              <div style={{ position: "relative", height: "200px", overflow: "hidden" }}>
                <img
                  src={hotel.image}
                  alt={hotel.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s ease" }}
                  onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.08)")}
                  onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                />
                <div className="image-overlay" style={{ position: "absolute", inset: 0 }} />
                <div style={{ position: "absolute", top: "12px", left: "12px" }}>
                  <span className="tag">{hotel.tag}</span>
                </div>
              </div>
              <div style={{ padding: "16px" }}>
                <h3 className="font-display" style={{ fontSize: "16px", fontWeight: 700, marginBottom: "4px" }}>
                  {hotel.name}
                </h3>
                <p className="font-body" style={{ fontSize: "13px", color: "rgba(255,255,255,0.45)", marginBottom: "12px" }}>
                  📍 {hotel.location}
                </p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
                  <div className="font-body" style={{ fontSize: "13px" }}>
                    <span className="star">★</span>
                    <span style={{ marginLeft: "4px", fontWeight: 600 }}>{hotel.rating}</span>
                    <span style={{ color: "rgba(255,255,255,0.35)", marginLeft: "4px" }}>({hotel.reviews})</span>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <span className="gold font-display" style={{ fontSize: "20px", fontWeight: 700 }}>
                      ฿{hotel.price.toLocaleString()}
                    </span>
                    <span className="font-body" style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)", marginLeft: "4px" }}>/ คืน</span>
                  </div>
                </div>
                <button className="btn-primary font-body" style={{
                  width: "100%", padding: "10px", fontSize: "14px", borderRadius: "10px"
                }}>
                  ดูรายละเอียด →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "0 40px 80px", maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{
          background: "linear-gradient(135deg, rgba(212,175,55,0.12) 0%, rgba(139,90,43,0.06) 100%)",
          border: "1px solid rgba(212,175,55,0.2)", borderRadius: "24px",
          padding: "60px", textAlign: "center",
          position: "relative", overflow: "hidden"
        }}>
          <div style={{
            position: "absolute", top: "-60px", right: "-60px",
            width: "300px", height: "300px", borderRadius: "50%",
            background: "rgba(212,175,55,0.05)", pointerEvents: "none"
          }} />
          <div className="section-label" style={{ marginBottom: "16px" }}>✦ สมาชิกพิเศษ</div>
          <h2 className="font-display" style={{ fontSize: "42px", fontWeight: 800, marginBottom: "16px", letterSpacing: "-1px" }}>
            สมัครวันนี้ รับส่วนลด <span className="gold">15%</span>
          </h2>
          <p className="font-body" style={{ color: "rgba(255,255,255,0.5)", fontSize: "16px", marginBottom: "32px" }}>
            เป็นสมาชิก LuxeStay และรับสิทธิพิเศษมากมาย รวมถึงราคาพิเศษเฉพาะสมาชิก
          </p>
          <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
            <input
              type="email"
              placeholder="กรอกอีเมลของคุณ"
              className="input-field font-body"
              style={{ padding: "14px 20px", fontSize: "15px", maxWidth: "320px", borderRadius: "12px" }}
            />
            <button className="btn-primary font-body" style={{ padding: "14px 28px", fontSize: "15px", whiteSpace: "nowrap" }}>
              สมัครเลย ✨
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="font-body" style={{
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "40px",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        color: "rgba(255,255,255,0.35)", fontSize: "14px"
      }}>
        <div className="font-display" style={{ fontSize: "18px", fontWeight: 700 }}>
          <span className="gold">Luxe</span>Stay
        </div>
        <div>© 2025 LuxeStay. All rights reserved.</div>
        <div style={{ display: "flex", gap: "20px" }}>
          {["นโยบายความเป็นส่วนตัว", "เงื่อนไขการใช้งาน", "ติดต่อเรา"].map(l => (
            <span key={l} style={{ cursor: "pointer", transition: "color 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.color = "#D4AF37")}
              onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.35)")}
            >{l}</span>
          ))}
        </div>
      </footer>
    </div>
  );
}