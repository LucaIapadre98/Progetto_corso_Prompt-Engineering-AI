
const steps = [
  {
    number: "01",
    title: "Le fondamenta",
    description: "Scopri HTML, CSS e JavaScript. Impara a costruire pagine web e comprendere la logica della programmazione.",
  },
  {
    number: "02",
    title: "La programmazione",
    description: "Approfondisci PHP, database, API e Git. Inizia a comprendere come funzionano le applicazioni web.",
  },
  {
    number: "03",
    title: "Progetti reali",
    description: "Realizza siti dinamici e piccoli gestionali, organizzando il codice con metodo.",
  },
];

const Roadmap = () => {
  return (
    <section className="bg-slate-50 py-24">
      <div className="container mx-auto px-6">

        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="font-bold uppercase tracking-widest text-indigo-600">
            Il percorso formativo
          </span>
          <h2 className="my-4 text-3xl font-extrabold text-slate-900 md:text-4xl">
            Tre fasi. Un unico obiettivo.
          </h2>
          <p className="text-slate-500">
            Trasforma gradualmente le nozioni teoriche in competenze pratiche.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <article
              key={step.number}
              className="rounded-2xl border border-slate-200 bg-white p-8"
            >
              <span className="text-4xl font-extrabold text-indigo-600">
                {step.number}
              </span>
              <h3 className="my-4 text-xl font-bold text-slate-900">
                {step.title}
              </h3>
              <p className="text-sm leading-7 text-slate-500">
                {step.description}
              </p>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Roadmap;
