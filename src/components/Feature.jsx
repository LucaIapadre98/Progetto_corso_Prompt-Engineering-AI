
import Button from "./Button";

const features = [
  {
    icon: "💻",
    title: "Lezioni pratiche",
    description: "Impara HTML, CSS, JavaScript e PHP attraverso esercizi e attività guidate.",
  },
  {
    icon: "🚀",
    title: "Progetti concreti",
    description: "Metti in pratica le conoscenze sviluppando siti web e applicazioni.",
  },
  {
    icon: "🎯",
    title: "Coaching e feedback",
    description: "Ricevi supporto, correggi gli errori e migliora il tuo codice.",
  },
];

const Features = () => {
  return (
    <section id="servizi" className="bg-slate-50 py-24">
      <div className="container mx-auto px-6">

        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="font-bold uppercase tracking-widest text-indigo-600">
            Il nostro metodo
          </span>
          <h2 className="my-4 text-3xl font-extrabold text-slate-900 md:text-4xl">
            Impara facendo, cresci creando.
          </h2>
          <p className="text-slate-500">
            Teoria, pratica e supporto per acquisire competenze concrete.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="mb-5 text-4xl">{feature.icon}</div>
              <h3 className="mb-3 text-xl font-bold text-slate-900">
                {feature.title}
              </h3>
              <p className="mb-6 text-sm leading-7 text-slate-500">
                {feature.description}
              </p>
              <Button variant="outline" size="sm">
                Scopri di più
              </Button>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Features;
