type SectionHeaderProps = {
  pill: string;
  title: string;
  description?: string;
  theme?: "dark" | "light";
  align?: "left" | "center";
};

function SectionHeader({
  pill,
  title,
  description,
  theme = "light",
  align = "left",
}: SectionHeaderProps) {
  return (
    <div
      className={`section-header section-header--${theme} section-header--${align}`}
    >
      <span className={theme === "dark" ? "space-pill" : "light-pill"}>
        {pill}
      </span>
      <h2 className="section-title">{title}</h2>
      {description ? <p className="section-sub">{description}</p> : null}
    </div>
  );
}

export default SectionHeader;
