
const topics = [
  ["HTML e CSS", "Struttura, design e responsive design."],
  ["JavaScript", "Logica, interazioni e manipolazione del DOM."],
  ["PHP e Database", "Backend, CRUD e gestione dei dati."],
  ["Git e GitHub", "Versionamento e gestione del codice."],
  ["Metodo di sviluppo", "Debugging, clean code e problem solving."],
];

const Learning = () => {
  return (
    <section id="imparare" className="py-24">
      <div className="container mx-auto grid items-center gap-14 px-6 md:grid-cols-2">

        <div className="flex min-h-80 items-center rounded-3xl bg-gradient-to-br from-indigo-600 to-[#25245b] p-10 text-white">
          <div className="rounded-2xl border border-white/20 bg-white/10 p-8">
            <h3 className="mb-4 text-3xl font-bold">
              Da principiante a developer.
            </h3>
            <p className="leading-7 text-indigo-100">
              Ogni competenza acquisita diventa un nuovo strumento
              per costruire qualcosa di concreto.
            </p>
          </div>
        </div>

        <div>
          <span className="font-bold uppercase tracking-widest text-indigo-600">
            Le tue competenze
          </span>
          <h2 className="my-4 text-3xl font-extrabold text-slate-900">
            Costruisci solide basi per il tuo futuro.
          </h2>
          <p className="mb-8 text-slate-500">
            Un percorso graduale per imparare lo sviluppo frontend e backend.
          </p>

          <ul className="space-y-5">
            {topics.map(([title, description]) => (
              <li key={title} className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-600">
                  ✓
                </span>
                <p className="text-sm text-slate-600">
                  <strong className="text-slate-900">{title}</strong>
                  {" – "}{description}
                </p>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
};

export default Learning;
