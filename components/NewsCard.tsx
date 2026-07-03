type NewsItem = {
  date:   string;
  title:  string;
  isNew?: boolean;
};

type Props = {
  items: NewsItem[];
};

export default function NewsCard({ items }: Props) {
  return (
    <ul
      className="flex flex-col gap-px bg-border rounded-[10px] overflow-hidden border border-border"
      role="list"
    >
      {items.map((item, i) => (
        <li
          key={i}
          className="flex items-center gap-4 bg-bg-card px-5 py-4 hover:bg-bg-subtle transition-colors duration-150"
        >
          {/* 日付: secondary・12px */}
          <time
            dateTime={item.date.replace(/\./g, "-")}
            className="font-mono text-[12px] text-text-secondary whitespace-nowrap min-w-[80px]"
          >
            {item.date}
          </time>

          {/* タイトル: primary・14px */}
          <span className="text-[14px] text-text-primary leading-snug flex-1">
            {item.title}
          </span>

          {item.isNew && (
            <span className="text-[10px] text-accent bg-bg-subtle border border-border-subtle rounded px-2 py-0.5 whitespace-nowrap ml-auto">
              New
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}