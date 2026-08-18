import Avatar from "./components/Avatar";

const hobbies = [
  { label: "健身", color: "bg-[#fdf2c7]", rotate: "-7deg", pos: "left-[6%] -top-7" },
  { label: "跑步", color: "bg-[#ffe1e3]", rotate: "5deg", pos: "left-[33%] -top-10" },
  { label: "AI", color: "bg-[#d7e6ff]", rotate: "-4deg", pos: "right-[30%] -top-8" },
  { label: "乒乓", color: "bg-[#d9f3df]", rotate: "8deg", pos: "right-[6%] -top-9" },
];

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f4efe3] px-4 py-20">
      <div className="relative w-[92%] max-w-sm sm:max-w-md">
        {/* 爱好便签：贴在卡片上沿，略微超出边界 */}
        {hobbies.map((h) => (
          <div
            key={h.label}
            className={`absolute ${h.pos} z-20 flex h-14 w-14 items-center justify-center rounded-[5px] ${h.color} text-sm font-medium text-[#3a342b] shadow-[0_6px_12px_-4px_rgba(40,33,25,0.45)]`}
            style={{ transform: `rotate(${h.rotate})` }}
          >
            <span className="absolute -top-1.5 left-1/2 h-3 w-8 -translate-x-1/2 rounded-sm bg-white/55 shadow-sm" />
            {h.label}
          </div>
        ))}

        {/* 名片卡片 */}
        <div className="relative z-10 rounded-2xl border border-[#e7ddc9] bg-[#fffdf7] px-8 py-12 shadow-[6px_6px_0_0_rgba(40,33,25,0.08),0_24px_50px_-18px_rgba(40,33,25,0.5)]">
          <div className="flex flex-col items-center gap-6">
            <Avatar size={132} />

            <h1
              className="font-serif text-6xl tracking-[0.15em] text-[#211c16]"
              style={{ textShadow: "0 2px 6px rgba(0,0,0,0.12)" }}
            >
              hsta
            </h1>

            <p className="max-w-[16rem] text-center text-[15px] leading-relaxed text-[#6b6256]">
              XXXXXXXXXX
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
