import { useState } from "react";

export default function Teste() {
  const [mensagem, setMensagem] = useState("");

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <section className="mx-auto flex min-h-screen w-full max-w-5xl flex-col justify-center px-6 py-16 sm:px-10">
        <div className="mb-8 inline-flex w-fit items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-200">
          <span className="h-2 w-2 rounded-full bg-cyan-300" aria-hidden="true" />
          Mini site de teste
        </div>

        <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-6xl">
          Uma ideia simples,
          <span className="block text-cyan-300">pronta para começar.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
          Esta é uma página de demonstração para testar conteúdo, interação e visual em diferentes tamanhos de tela.
        </p>

        <form
          className="mt-10 flex w-full max-w-xl flex-col gap-3 sm:flex-row"
          onSubmit={(event) => {
            event.preventDefault();
            setMensagem("Tudo certo! O formulário de teste está funcionando.");
          }}
        >
          <label className="sr-only" htmlFor="email-teste">Seu e-mail</label>
          <input
            id="email-teste"
            type="email"
            required
            placeholder="voce@exemplo.com"
            className="min-h-12 min-w-0 flex-1 rounded-lg border border-slate-700 bg-slate-900 px-4 text-base text-white placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/30"
          />
          <button
            type="submit"
            className="min-h-12 rounded-lg bg-cyan-300 px-6 font-semibold text-slate-950 transition-colors hover:bg-cyan-200 focus:outline-none focus:ring-2 focus:ring-cyan-200 focus:ring-offset-2 focus:ring-offset-slate-950"
          >
            Testar formulário
          </button>
        </form>
        <p aria-live="polite" className="mt-3 min-h-6 text-sm text-cyan-200">{mensagem}</p>

        <div className="mt-16 grid gap-4 border-t border-slate-800 pt-8 sm:grid-cols-3">
          <div>
            <p className="text-sm font-semibold text-white">Direto ao ponto</p>
            <p className="mt-2 text-sm leading-6 text-slate-400">Uma apresentação clara para a sua ideia.</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Responsivo</p>
            <p className="mt-2 text-sm leading-6 text-slate-400">Conteúdo adaptado para celular e desktop.</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Interativo</p>
            <p className="mt-2 text-sm leading-6 text-slate-400">Um formulário funcional para demonstração.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
