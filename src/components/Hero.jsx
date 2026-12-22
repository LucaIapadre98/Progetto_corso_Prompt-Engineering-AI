
import Button from "./Button";
import { scrollToSection } from "../js/utils";

const Hero = () => {
  return (
    <section
      id="home"
      className="bg-gradient-to-br from-[#101827] via-[#172338] to-[#25245b] py-24 text-white"
    >
      <div className="container mx-auto grid items-center gap-14 px-6 md:grid-cols-2">

        <div>
          <span className="mb-6 inline-block rounded-full border border-indigo-400/40 bg-indigo-500/20 px-4 py-2 text-xs font-bold uppercase tracking-wider text-indigo-200">
            Il tuo percorso nel digitale
          </span>

          <h1 className="mb-6 text-4xl font-extrabold leading-tight md:text-6xl">
            Il tuo futuro nel{" "}
            <span className="text-indigo-400">
              Web Development
            </span>{" "}
            inizia qui.
          </h1>

          <p className="mb-8 max-w-xl text-lg leading-relaxed text-slate-300">
            Impara a sviluppare siti web e applicazioni
            partendo da zero. Un percorso pratico e guidato.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button
              size="lg"
              onClick={() => scrollToSection("servizi")}
            >
              Scopri il percorso →
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="border-white/30 text-white hover:bg-white/10"
              onClick={() => scrollToSection("imparare")}
            >
              Cosa imparerai
            </Button>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0c1422] p-8 shadow-2xl">
          <div className="mb-6 flex gap-2">
            <span className="h-3 w-3 rounded-full bg-red-400" />
            <span className="h-3 w-3 rounded-full bg-yellow-400" />
            <span className="h-3 w-3 rounded-full bg-green-400" />
          </div>

          <pre className="overflow-x-auto text-sm leading-8 text-slate-300">
            <code>
              <span className="text-purple-400">&lt;html&gt;</span>{"\n"}
              {"  "}<span className="text-purple-400">&lt;body&gt;</span>{"\n"}
              {"    "}<span className="text-purple-400">&lt;h1&gt;</span>{"\n"}
              {"      "}<span className="text-green-400">Ciao, mondo!</span>{"\n"}
              {"    "}<span className="text-purple-400">&lt;/h1&gt;</span>{"\n"}
              {"  "}<span className="text-purple-400">&lt;/body&gt;</span>{"\n"}
              <span className="text-purple-400">&lt;/html&gt;</span>
            </code>
          </pre>
        </div>

      </div>
    </section>
  );
};

export default Hero;
