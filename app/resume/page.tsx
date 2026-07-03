import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Resume",
  description: "職歴・スキル・資格",
};

// ========================================================
// ▼ ここを自分の情報に書き換える
// ========================================================

// 職歴・インターン（新しい順）
const EXPERIENCE: TimelineItem[] = [
  {
    period: "2025.04 — 2026.06",
    org:    "株式会社Skillnote",
    role:   "マーケティングインターン",
    desc:   "主にデータの集計・分析・加工による施策提案の補佐を担当。\n1年間勤務をし、HubspotやWordPressなどのローコードツールの使用や分析も経験し、開発に役立つ知識をデータの観点から実践で学びました",
  },
  {
    period: "2022.12 — 現在",
    org:    "Waseda IT Leader Lab (WILL)",
    role:   "フロントエンド",
    desc:   "フロントエンドを学習し、修了後はレビュアーを担当。\nその後、SNSチームを経験した後、WILLの公式HPプロジェクトを担当し、開発にも携わりました。\n現在は、WILLの親サークルであるPlayGroundの公式HPの改装プロジェクトを立ち上げ、リーダーとして着手しております",
  },
];

// スキル（グループ分けして列挙）
const SKILLS: SkillGroup[] = [
  {
    label: "Frontend",
    tags:  ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    label: "Backend",
    tags:  ["Node.js", "PostgreSQL"],
  },
  {
    label: "Tools",
    tags:  ["Git/GitHub", "Figma", "Vercel", "Stitch"],
  },
];

// 資格・受賞歴（新しい順）
const CERTIFICATIONS: CertItem[] = [
  { year: "2026.6", name: "基本情報技術者試験" },
  { year: "2026.4", name: "中国語検定準4級" },
  { year: "2025.5", name: "TOEIC 920点" },
  { year: "2021.9", name: "英検1級" },
];
// ========================================================

type TimelineItem = { period: string; org: string; role: string; desc?: string };
type SkillGroup   = { label: string; tags: string[] };
type CertItem     = { year: string; name: string };
 
export default function ResumePage() {
  return (
    <div className="max-w-2xl mx-auto px-6">
 
      <header className="py-12 pb-8">
        <SectionHeading label="Career" />
        <h1 className="text-2xl font-semibold tracking-tight">Resume</h1>
      </header>
 
      <hr className="border-border" />
 
      {/* ---- Experience ---- */}
      <section className="py-8" aria-labelledby="resume-experience">
        <h2 id="resume-experience" className="font-mono text-[11px] tracking-[0.18em] uppercase text-accent mb-6">
          Experience
        </h2>
        <ol className="relative flex flex-col">
          {EXPERIENCE.map((item, i) => (
            <li key={i} className="flex gap-4 pb-8 last:pb-0">
              <div className="flex flex-col items-center w-10 flex-shrink-0">
                <span className="w-2 h-2 mt-[6px] rounded-full flex-shrink-0 bg-accent shadow-accent-sm" aria-hidden />
                {i < EXPERIENCE.length - 1 && (
                  <span className="flex-1 w-px bg-border mt-2" aria-hidden />
                )}
              </div>
              <div className="flex-1">
                {/* 期間: やや明るく */}
                <p className="font-mono text-[12px] text-text-secondary mb-1">
                  {item.period}
                </p>
                {/* 会社名: primary・少し大きく */}
                <p className="text-[15px] font-semibold text-text-primary">
                  {item.org}
                </p>
                {/* 役職: secondary → 13px に上げて読みやすく */}
                <p className="text-[13px] text-text-secondary mt-1">
                  {item.role}
                </p>
                {/* 説明: muted → secondary に上げて読みやすく */}
                {item.desc && (
                  <p className="text-[13px] text-text-secondary mt-2 leading-relaxed">
                    {item.desc}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>
 
      <hr className="border-border" />
 
      {/* ---- Skills ---- */}
      <section className="py-8" aria-labelledby="resume-skills">
        <h2 id="resume-skills" className="font-mono text-[11px] tracking-[0.18em] uppercase text-accent mb-6">
          Skills
        </h2>
        <div className="flex flex-col gap-5">
          {SKILLS.map(({ label, tags }) => (
            <div key={label}>
              {/* グループラベル: muted → secondary */}
              <p className="font-mono text-[12px] text-text-secondary tracking-[0.05em] mb-2">
                {label}
              </p>
              <ul className="flex flex-wrap gap-2" aria-label={`${label}のスキル`}>
                {tags.map((tag) => (
                  <li
                    key={tag}
                    className="
                      text-[12px] text-text-primary
                      bg-bg-subtle border border-border-subtle
                      rounded-md px-3 py-1
                    "
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
 
      <hr className="border-border" />
 
      {/* ---- Certifications ---- */}
      <section className="py-8 pb-16" aria-labelledby="resume-certs">
        <h2 id="resume-certs" className="font-mono text-[11px] tracking-[0.18em] uppercase text-accent mb-6">
          Certifications
        </h2>
        <ul className="flex flex-col gap-px bg-border rounded-xl overflow-hidden border border-border" role="list">
          {CERTIFICATIONS.map(({ year, name }) => (
            <li key={name} className="flex items-center gap-4 bg-bg-card px-5 py-3.5">
              {/* 年: secondary に上げる */}
              <time className="font-mono text-[12px] text-text-secondary min-w-[40px]">
                {year}
              </time>
              {/* 資格名: secondary → primary に */}
              <span className="text-[14px] text-text-primary">{name}</span>
            </li>
          ))}
        </ul>
      </section>
 
    </div>
  );
}