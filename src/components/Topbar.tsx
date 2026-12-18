import BrandMark from "./BrandMark";

type NavItem = {
  label: string;
  href: string;
};

type TopbarProps = {
  menuOpen: boolean;
  navItems: NavItem[];
  onToggleMenu: () => void;
  onNavigate: (href: string) => void;
};

function Topbar({
  menuOpen,
  navItems,
  onToggleMenu,
  onNavigate,
}: TopbarProps) {
  const handleClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    event.preventDefault();
    onNavigate(href);
  };

  return (
    <header className="topbar">
      <div className="topbar__bar">
        <a
          className="topbar__brand"
          href="#home"
          onClick={(e) => handleClick(e, "#home")}
        >
          <BrandMark size={24} />
          <span className="topbar__wordmark">Trần Văn Hậu</span>
        </a>

        <nav className={`topbar__nav ${menuOpen ? "is-open" : ""}`}>
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="topbar__link"
              onClick={(e) => handleClick(e, item.href)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="topbar__actions">
          <a
            href="https://github.com/TrVHau"
            target="_blank"
            rel="noreferrer"
            className="topbar__gh"
          >
            GITHUB ↗
          </a>
          <a
            href="#contact"
            className="button button--primary button--nav"
            onClick={(e) => handleClick(e, "#contact")}
          >
            LIÊN HỆ
          </a>
          <button
            type="button"
            className={`menu-toggle ${menuOpen ? "is-open" : ""}`}
            onClick={onToggleMenu}
            aria-expanded={menuOpen}
            aria-label="Mở menu điều hướng"
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Topbar;
