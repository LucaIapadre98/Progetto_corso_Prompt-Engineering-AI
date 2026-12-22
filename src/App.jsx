
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Feature";
import Learning from "./components/Learingn";
import Roadmap from "./components/Roadmap";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Features />
        <Learning />
        <Roadmap />

        <section className="bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-20 text-center text-white">
          <div className="mx-auto max-w-2xl">
            <h2 className="mb-4 text-3xl font-extrabold">
              Il prossimo progetto potrebbe essere il tuo.
            </h2>
            <p className="mb-8 text-indigo-100">
              Inizia dalle basi e trasforma le tue idee in applicazioni web.
            </p>
            <a
              href="#login"
              className="inline-flex rounded-lg bg-white px-7 py-3 font-bold text-indigo-600 transition hover:-translate-y-1"
            >
              Inizia il tuo percorso →
            </a>
          </div>
        </section>

        <section className="py-20" id="dove-siamo">
          <div className="container mx-auto grid gap-6 px-6 md:grid-cols-2">
            <article className="rounded-xl border border-slate-200 p-8">
              <h3 className="mb-3 text-xl font-bold">Dove siamo</h3>
              <p className="text-slate-500">
                Un servizio di coaching online, accessibile ovunque tu voglia imparare.
              </p>
            </article>

            <article className="rounded-xl border border-slate-200 p-8" id="blog">
              <h3 className="mb-3 text-xl font-bold">Blog</h3>
              <p className="text-slate-500">
                Guide e approfondimenti sul mondo dello sviluppo web.
              </p>
            </article>

            <article className="rounded-xl border border-slate-200 p-8 md:col-span-2" id="login">
              <h3 className="mb-3 text-xl font-bold">Area Login</h3>
              <p className="text-slate-500">
                Area personale dimostrativa: autenticazione da implementare.
              </p>
            </article>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default App;
