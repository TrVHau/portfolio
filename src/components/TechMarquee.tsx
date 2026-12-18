type TechMarqueeProps = {
  rows: [string[], string[]];
};

function TechMarquee({ rows }: TechMarqueeProps) {
  return (
    <div className="marquee-band" aria-label="Công nghệ và công cụ sử dụng">
      <div className="container marquee-band__head">
        <span className="light-pill">TECH STACK &amp; CÔNG CỤ</span>
        <p className="marquee-band__sub">
          Ngôn ngữ, framework và hạ tầng đồng hành cùng các sản phẩm
        </p>
      </div>

      <div className="marquee-tracks">
        {rows.map((items, rowIdx) => (
          <div
            key={rowIdx}
            className={`marquee-row ${
              rowIdx === 1 ? "marquee-row--reverse" : ""
            }`}
          >
            <div className="marquee-track">
              {items.map((item) => (
                <span key={`a-${item}`} className="marquee-chip">
                  {item}
                </span>
              ))}
              {items.map((item) => (
                <span
                  key={`b-${item}`}
                  className="marquee-chip"
                  aria-hidden="true"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TechMarquee;
