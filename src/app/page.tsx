import Image from "next/image";
import Link from "next/link";

import BlogCarousel from "@/components/BlogCarousel";
import NotifyForm from "@/components/NotifyForm";
import Parallax from "@/components/Parallax";
import SeasonStrip from "@/components/SeasonStrip";
import VarietyCard from "@/components/VarietyCard";
import { plans } from "@/data/plans";
import { varieties } from "@/data/varieties";

const badges = [
  { icon: "🌞", title: "產地直送", description: "台南玉井果園採收後 24 小時內出貨，鎖住新鮮。" },
  { icon: "🔍", title: "分級嚴選", description: "每顆芒果皆經人工分級，確保甜度與外觀一致。" },
  { icon: "❄️", title: "低溫配送", description: "全程冷藏物流，避免悶熟與碰傷。" },
  { icon: "🤝", title: "鮮度保證", description: "若有損傷或品質問題，7 日內可申請退換。" },
];

export default function Home() {
  return (
    <>
      <section id="hero" className="scroll-mt-24 border-b border-ink/10 px-6 pt-16 pb-20 sm:pt-24">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1.1fr_1fr] md:items-center">
          <div>
            <div className="mb-6 flex items-center gap-3 text-xs font-medium tracking-[0.2em] text-ink/40 uppercase">
              <span className="h-px w-8 bg-ink/30" />
              Tainan Yujing Mango
            </div>
            <h1 className="font-serif text-4xl leading-[1.15] font-semibold text-ink sm:text-5xl md:text-6xl">
              來自玉井，<span className="text-accent italic">最甜</span>的驕傲
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-ink/65 sm:text-lg">
              嚴選台南玉井愛文、金煌等人氣芒果品種，從果園到餐桌，把最飽滿的甜度與香氣，直接送到你家。
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href="#notify"
                className="rounded-sm bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-accent"
              >
                搶先登記通知我
              </a>
              <a href="#varieties" className="group flex items-center gap-2 text-sm font-medium text-ink/70">
                認識芒果品種
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </a>
            </div>
            <p className="mt-10 text-xs text-ink/40">尚未開賣．5 種精選品種．即將產地直送</p>
          </div>

          <div className="relative aspect-4/5 w-full overflow-hidden rounded-sm border border-ink/10">
            <Parallax speed={0.12} className="absolute inset-x-0 -top-[12%] h-[124%]">
              <Image
                src="/images/mango-4.jpg"
                alt="台南玉井產地芒果"
                fill
                priority
                sizes="(min-width: 768px) 45vw, 100vw"
                className="object-cover"
              />
            </Parallax>
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-sm border border-paper/30 bg-ink/30 px-4 py-2 text-xs text-paper backdrop-blur-sm">
              <span>玉井直採．即將上市</span>
              <span>#台農一號</span>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-ink/10 bg-paper/60 px-6 py-12">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-ink/10 sm:grid-cols-4">
          {badges.map((badge) => (
            <div key={badge.title} className="flex flex-col gap-2 bg-paper p-6">
              <span className="text-2xl">{badge.icon}</span>
              <p className="font-serif text-base font-semibold text-ink">{badge.title}</p>
              <p className="text-xs leading-relaxed text-ink/60">{badge.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="varieties" className="scroll-mt-24 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-medium tracking-[0.2em] text-ink/40 uppercase">Varieties</span>
              <h2 className="font-serif text-3xl font-semibold text-ink sm:text-4xl">五種人氣芒果品種</h2>
            </div>
            <p className="max-w-sm text-sm text-ink/60 sm:text-right">
              每種都有不同的香氣與甜度表現，點選方案前先認識它們的個性。
            </p>
          </div>

          <div className="grid grid-cols-1 gap-px bg-ink/10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {varieties.map((variety, index) => (
              <VarietyCard key={variety.nameEn} variety={variety} index={index} />
            ))}
          </div>
        </div>
      </section>

      <SeasonStrip />

      <section id="notify" className="scroll-mt-24 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-medium tracking-[0.2em] text-ink/40 uppercase">Coming Soon</span>
              <h2 className="font-serif text-3xl font-semibold text-ink sm:text-4xl">芒果還沒開賣，先讓我們通知你</h2>
            </div>
            <p className="max-w-sm text-sm text-ink/60 sm:text-right">
              以下是規劃中的購買方案，實際上市時間與價格將依產季調整。
            </p>
          </div>

          <div className="grid grid-cols-1 gap-px bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`flex flex-col gap-4 p-6 ${plan.highlight ? "bg-ink text-paper" : "bg-paper/60 text-ink"}`}
              >
                {plan.highlight && (
                  <span className="w-fit rounded-sm border border-paper/30 px-2 py-1 text-[11px] tracking-wide">
                    預期人氣款
                  </span>
                )}
                <div>
                  <h3 className="font-serif text-xl font-semibold">{plan.name}</h3>
                  <p className={`text-xs tracking-[0.1em] ${plan.highlight ? "text-paper/60" : "text-ink/40"}`}>
                    {plan.weight}
                  </p>
                </div>
                <p className="font-serif text-3xl font-semibold">{plan.price}</p>
                <p className={`text-sm leading-relaxed ${plan.highlight ? "text-paper/75" : "text-ink/65"}`}>
                  {plan.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-px border border-ink/10 border-t-0 bg-paper/60 p-8 sm:p-10">
            <h3 className="font-serif text-xl font-semibold text-ink">搶先留下 Email，上市第一時間通知你</h3>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink/60">
              留下聯絡方式，我們開賣時會優先寄信給你，說明正式的方案與價格。
            </p>
            <div className="mt-6 max-w-lg">
              <NotifyForm />
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-24 px-6 pb-24">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1.3fr_1fr]">
          <div>
            <Parallax speed={-0.08} className="inline-block">
              <span aria-hidden className="font-serif text-7xl leading-none text-accent/30">
                “
              </span>
            </Parallax>
            <h2 className="-mt-6 font-serif text-2xl leading-snug font-semibold text-ink sm:text-3xl">
              從玉井的果園，到你家的餐桌——三代人用同一片土地，種出台灣最驕傲的滋味。
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-ink/65 sm:text-base">
              台南玉井是台灣最具代表性的芒果產區，日夜溫差與充足日照造就了果實的香氣與甜度。我們堅持果實在欉自然成熟才採收，並以人工分級把關每一箱出貨的品質，讓每一口都是當季最好的滋味。
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-px self-start bg-ink/10">
            {[
              { label: "栽培歷史", value: "三代人" },
              { label: "精選品種", value: "5 種" },
              { label: "出貨時效", value: "24 小時" },
              { label: "鮮度保證", value: "7 日內" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1 bg-paper p-6">
                <dt className="text-xs font-medium tracking-[0.15em] text-ink/40 uppercase">{stat.label}</dt>
                <dd className="font-serif text-3xl font-semibold text-ink">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="blog" className="scroll-mt-24 border-t border-ink/10 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-medium tracking-[0.2em] text-ink/40 uppercase">Journal</span>
              <h2 className="font-serif text-3xl font-semibold text-ink sm:text-4xl">芒果知識</h2>
            </div>
            <Link href="/blog" className="group flex items-center gap-2 text-sm font-medium text-ink/70">
              查看全部文章
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>

          <BlogCarousel />
        </div>
      </section>

      <section id="contact" className="scroll-mt-24 border-t border-ink/10 bg-ink px-6 py-20 text-paper">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6">
          <span className="text-xs font-medium tracking-[0.2em] text-paper/50 uppercase">Get In Touch</span>
          <h2 className="font-serif text-3xl font-semibold sm:text-4xl">有任何問題，想先問我們嗎？</h2>
          <p className="max-w-xl text-sm leading-relaxed text-paper/70 sm:text-base">
            無論是想了解品種、方案還是預計出貨時間，都歡迎先寫信給我們，開賣時也會優先通知你。
          </p>
          <a
            href="mailto:order@mango-honpo.example"
            className="rounded-sm bg-paper px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-accent hover:text-paper"
          >
            寄信詢問
          </a>
        </div>
      </section>
    </>
  );
}
