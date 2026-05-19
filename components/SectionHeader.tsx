type Props = {
  icon: string;
  title: string;
};

export default function SectionHeader({ icon, title }: Props) {
  return (
    <div className="mt-14 mb-5">
      <div className="flex items-baseline gap-3">
        <span aria-hidden className="text-lg leading-none">
          {icon}
        </span>
        <h2 className="text-[13px] font-semibold uppercase tracking-[0.24em] text-fg">
          {title}
        </h2>
      </div>
      <div className="mt-3 h-px bg-accent/70 w-12" />
    </div>
  );
}
