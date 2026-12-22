
const Navbar = () => {
  const links = [
    { label: "HOME", href: "#home" },
    { label: "DOVE SIAMO", href: "#dove-siamo" },
    { label: "SERVIZI", href: "#servizi" },
    { label: "BLOG", href: "#blog" },
    { label: "LOGIN", href: "#login" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#101827]/95 text-white backdrop-blur">
      <nav className="container mx-auto flex flex-wrap items-center justify-between gap-5 px-6 py-5">
        <a href="#home" className="text-2xl font-extrabold">
          Code<span className="text-indigo-400">Path.</span>
        </a>

        <ul className="flex flex-wrap items-center gap-5 text-xs font-bold md:gap-7">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="transition hover:text-indigo-300"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
