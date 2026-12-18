import React from "react";

/**
 * "บ้านไข่ดาว" — the same breakfast-shop landing page, starting from a deliberately bad version
 * and fixed one design principle at a time.
 *
 * ?step=0 is the broken page. Every step turns on one more fix (cumulative):
 *   1 contrast · 2 hierarchy · 3 whitespace · 4 proximity · 5 alignment · 6 consistency
 * ?only=<fix> turns on just one fix, to compare it alone.
 *
 * The markup and the words never change. Each fix is a class on .page (f-space, f-align, ...),
 * and the bad version of each principle lives in style.css under `.page:not(.f-<fix>)`.
 * Every region carries data-ui="<name>" so capture.mjs can record its box for zooming in the video.
 */

export const FIXES = ["contrast", "hier", "space", "prox", "align", "consist"] as const;
type Fix = (typeof FIXES)[number];

const params = new URLSearchParams(location.search);
const only = params.get("only") as Fix | null;
const step = Math.max(0, Math.min(FIXES.length, Number(params.get("step") ?? FIXES.length)));
const ON: Fix[] = only && FIXES.includes(only) ? [only] : FIXES.slice(0, step);

const MENU = [
  { n: "ข้าวไข่ดาวกุนเชียง", p: 55, t: "ขายดี" },
  { n: "ขนมปังไข่กระทะ", p: 65, t: "ใหม่" },
  { n: "โจ๊กหมูไข่ลวก", p: 50, t: "" },
];

function Egg({ size = 120, tilt = 0 }: { size?: number; tilt?: number }) {
  return (
    <div className="egg" style={{ width: size, height: size * 0.86, transform: `rotate(${tilt}deg)` }}>
      <i style={{ width: size * 0.42, height: size * 0.42 }} />
    </div>
  );
}

export function App() {
  return (
    <div className={["page", ...ON.map((f) => `f-${f}`)].join(" ")} data-step={ON.length}>
      <header data-ui="header" className="topnav">
        <div className="logo" data-ui="logo">
          <i />
          บ้านไข่ดาว
        </div>
        <nav data-ui="nav">
          <a>เมนู</a>
          <a>สาขา</a>
          <a>เรื่องของร้าน</a>
        </nav>
        <button className="btn sm" data-ui="nav-cta">
          สั่งเลย
        </button>
      </header>

      <section data-ui="hero" className="hero">
        <div data-ui="hero-text" className="hero-text">
          <span className="kicker" data-ui="kicker">
            เปิด 6 โมงเช้า ทุกวัน
          </span>
          <h1 data-ui="headline">
            ไข่ดาวขอบกรอบ
            <br />
            ไข่แดงเยิ้ม
          </h1>
          <p data-ui="para">ข้าวไข่ดาว โจ๊ก ขนมปังไข่กระทะ ทำสดทุกจาน ส่งถึงออฟฟิศก่อน 9 โมง</p>
          <div className="row" data-ui="buttons">
            <button data-ui="cta" className="btn big">
              สั่งอาหารเช้า
            </button>
            <button data-ui="ghost" className="btn ghost big">
              ดูเมนู
            </button>
          </div>
        </div>
        <div data-ui="hero-image" className="hero-img">
          <div className="plate">
            <Egg size={250} />
            <Egg size={150} tilt={30} />
          </div>
        </div>
      </section>

      <section data-ui="menu" className="menu">
        {MENU.map((m, i) => (
          <article key={m.n} className={`card c${i + 1}`} data-ui={`card-${i + 1}`}>
            <div className="thumb">
              <Egg size={84} tilt={i * 20 - 10} />
            </div>
            <div className="info">
              <div className="name">
                {m.n}
                {m.t && <span className="tag">{m.t}</span>}
              </div>
              <div className="price">{m.p} บาท</div>
            </div>
            <button className="btn add" aria-label="เพิ่ม">
              +
            </button>
          </article>
        ))}
      </section>
    </div>
  );
}
