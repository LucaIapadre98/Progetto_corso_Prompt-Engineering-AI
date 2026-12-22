
const Footer = () => {
  return (
    <footer className="bg-[#101827] py-14 text-slate-400">
      <div className="container mx-auto grid gap-10 px-6 md:grid-cols-3">

        <div>
          <a href="#home" className="text-2xl font-extrabold text-white">
            Code<span className="text-indigo-400">Path.</span>
          </a>
          <p className="mt-4 max-w-sm text-sm leading-7">
            Il punto di partenza per imparare a sviluppare il web
            e trasformare la passione per la tecnologia in competenze concrete.
          </p>
        </div>

        <div>
          <h3 className="mb-4 font-bold text-white">Navigazione</h3>
          <ul className="space-y-3 text-sm">
            <li><a href="#home" className="hover:text-white">Home</a></li>
            <li><a href="#servizi" className="hover:text-white">Servizi</a></li>
            <li><a href="#imparare" className="hover:text-white">Cosa imparerai</a></li>
            <li><a href="#blog" className="hover:text-white">Blog</a></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-bold text-white">Informazioni</h3>
          <ul className="space-y-3 text-sm">
            <li><a href="#dove-siamo" className="hover:text-white">Dove siamo</a></li>
            <li><a href="#login" className="hover:text-white">Area Login</a></li>
          </ul>
        </div>

      </div>

      <div className="container mx-auto mt-10 border-t border-white/10 px-6 pt-6 text-center text-xs">
        © 2026 CodePath. Tutti i diritti riservati.
      </div>
    </footer>
  );
};

export default Footer;
