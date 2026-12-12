export default function SectionHead({ num, title, kicker }: { num: string; title: string; kicker?: string }) {
  return (
    <div className="reveal mb-10">
      <p className="eyebrow">
        {num} <span className="faint">/</span> {kicker}
      </p>
      <h2 className="display font-extrabold text-[2rem] sm:text-[2.5rem] mt-2">{title}</h2>
    </div>
  );
}
