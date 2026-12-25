import Link from "next/link";

const links = [
  { href: "/#hero", label: "首頁" },
  { href: "/#varieties", label: "芒果品種" },
  { href: "/#notify", label: "搶先預約" },
  { href: "/blog", label: "芒果知識" },
  { href: "/game", label: "小遊戲" },
  { href: "/#about", label: "果園故事" },
  { href: "/#contact", label: "聯絡訂購" },
];

const contacts = [
  { label: "訂購專線", value: "(06) 123-4567（示範用）" },
  { label: "LINE 官方帳號", value: "@mango-honpo（示範用）" },
  { label: "Email", value: "order@mango-honpo.example" },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-[2fr_1fr_1.3fr]">
          <div>
            <p className="font-serif text-3xl font-semibold sm:text-4xl">芒果本舖</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-paper/60">
              來自台南玉井的果園直送，嚴選愛文、金煌等人氣品種，把當季最甜的芒果送到你家餐桌。
            </p>
          </div>

          <nav className="flex flex-col gap-3 text-sm text-paper/70">
            <span className="text-xs font-medium tracking-[0.2em] text-paper/40 uppercase">瀏覽</span>
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="w-fit transition-colors hover:text-paper">
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-3 text-sm text-paper/70">
            <span className="text-xs font-medium tracking-[0.2em] text-paper/40 uppercase">聯絡方式</span>
            {contacts.map((contact) => (
              <div key={contact.label}>
                <p className="text-xs text-paper/40">{contact.label}</p>
                <p>{contact.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-paper/10 pt-6 text-xs text-paper/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© 芒果本舖．僅為設計練習範例網站，非真實銷售通路</p>
          <p>Design Practice — Not an official store</p>
        </div>
      </div>
    </footer>
  );
}
