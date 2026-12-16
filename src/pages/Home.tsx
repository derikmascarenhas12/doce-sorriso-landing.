import { useState } from "react";
import {
  AVISO_PRECOS,
  BAIRRO_CIDADE,
  HORARIOS,
  INSTAGRAM_URL,
  INSTAGRAM_USUARIO,
  ITENS_DO_MENU,
  NOME_DA_LOJA,
  WHATSAPP_EXIBICAO,
  enderecoExibido,
  formatarPreco,
  linkEncomenda,
  linkMapaIncorporado,
  linkRotaGoogleMaps,
  linkWhatsApp,
} from "../data/site";
import { CARDAPIO, type Produto } from "../data/cardapio";

export default function Home() {
  const [categoriaAtiva, setCategoriaAtiva] = useState<string>("todos");

  const categoriasVisiveis =
    categoriaAtiva === "todos"
      ? CARDAPIO
      : CARDAPIO.filter((cat) => cat.id === categoriaAtiva);

  const renderProduto = (produto: Produto) => {
    const rotuloPreco = produto.unidadeRotulo ?? "a confirmar";

    return (
      <article
        key={produto.nome}
        className="rounded-2xl border border-pink-100 bg-white p-5 shadow-sm flex flex-col justify-between gap-4"
      >
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span
              className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                produto.corDaEtiqueta === "azul"
                  ? "bg-sky-100 text-sky-800"
                  : "bg-pink-100 text-pink-800"
              }`}
            >
              {produto.etiqueta}
            </span>
            <span className="text-xs font-medium text-neutral-500">
              {rotuloPreco}
            </span>
          </div>

          <h3 className="text-lg font-bold text-neutral-900">{produto.nome}</h3>
          <p className="text-sm text-neutral-600 leading-relaxed">
            {produto.descricao}
          </p>
        </div>

        <div className="pt-3 border-t border-neutral-100 flex items-center justify-between gap-3">
          <div>
            <span className="block text-xs text-neutral-500">A partir de</span>
            <strong className="text-base font-bold text-pink-700">
              {formatarPreco(produto.precoAPartirDe)}
            </strong>
          </div>

          <a
            href={linkEncomenda(produto.nome)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-pink-600 px-4 py-2 text-sm font-semibold text-white hover:bg-pink-700 transition"
          >
            Encomendar
          </a>
        </div>
      </article>
    );
  };

  return (
    <div id="inicio" className="min-h-screen bg-neutral-50 text-neutral-900">
      <header className="sticky top-0 z-30 border-b border-pink-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 gap-4">
          <a href="#inicio" className="text-lg font-extrabold text-pink-700">
            {NOME_DA_LOJA}
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-neutral-700">
            {ITENS_DO_MENU.map((item) => (
              <a
                key={item.alvo}
                href={`#${item.alvo}`}
                className="hover:text-pink-700 transition"
              >
                {item.rotulo}
              </a>
            ))}
          </nav>

          <a
            href={linkWhatsApp()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-pink-600 px-4 py-2 text-sm font-semibold text-white hover:bg-pink-700 transition"
          >
            WhatsApp
          </a>
        </div>
      </header>

      <section className="bg-gradient-to-b from-pink-50 to-white py-14 px-4 border-b border-pink-100">
        <div className="mx-auto max-w-4xl text-center space-y-5">
          <span className="inline-block rounded-full bg-pink-100 px-4 py-1 text-xs font-bold uppercase tracking-wide text-pink-800">
            Especial de Natal • {BAIRRO_CIDADE}
          </span>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-neutral-900">
            Doces artesanais para adoçar o seu Natal
          </h1>

          <p className="mx-auto max-w-2xl text-base sm:text-lg text-neutral-600">
            Docinhos a partir de <strong>R$ 2,40</strong> (mínimo de{" "}
            <strong>25 unidades</strong>), caixas especiais, sobremesas e cestas
            para presentear e celebrar em família.
          </p>

          <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900">
            {AVISO_PRECOS}
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <a
              href={linkWhatsApp()}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-pink-600 px-6 py-3 text-sm font-semibold text-white hover:bg-pink-700 transition"
            >
              Pedir pelo WhatsApp ({WHATSAPP_EXIBICAO})
            </a>
            <a
              href="#especiais-de-natal"
              className="rounded-xl border border-pink-200 bg-white px-6 py-3 text-sm font-semibold text-pink-700 hover:bg-pink-50 transition"
            >
              Ver Especiais de Natal
            </a>
          </div>
        </div>
      </section>

      <main id="cardapio" className="mx-auto max-w-6xl px-4 py-12 space-y-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900">
              Cardápio
            </h2>
            <p className="text-sm text-neutral-600 mt-1">{AVISO_PRECOS}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCategoriaAtiva("todos")}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                categoriaAtiva === "todos"
                  ? "bg-pink-600 text-white"
                  : "bg-white border border-neutral-200 text-neutral-700 hover:bg-neutral-100"
              }`}
            >
              Todos
            </button>
            {CARDAPIO.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategoriaAtiva(cat.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  categoriaAtiva === cat.id
                    ? "bg-pink-600 text-white"
                    : "bg-white border border-neutral-200 text-neutral-700 hover:bg-neutral-100"
                }`}
              >
                {cat.tituloCurto}
              </button>
            ))}
          </div>
        </div>

        {categoriasVisiveis.map((categoria) => (
          <section
            key={categoria.id}
            id={categoria.id}
            className="space-y-5 scroll-mt-20"
          >
            <h3 className="text-xl font-bold text-neutral-900 border-b border-neutral-200 pb-2">
              {categoria.titulo}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {categoria.produtos.map(renderProduto)}
            </div>
          </section>
        ))}

        <section
          id="instagram"
          className="rounded-2xl border border-pink-100 bg-white p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <div className="space-y-1">
            <h2 className="text-xl font-extrabold text-neutral-900">
              Acompanhe no Instagram ({INSTAGRAM_USUARIO})
            </h2>
            <p className="text-sm text-neutral-600">
              Veja bastidores, fornadas recentes e novidades especiais de Natal.
            </p>
          </div>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-pink-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-pink-700 transition"
          >
            Abrir Instagram
          </a>
        </section>

        <section
          id="onde-estamos"
          className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8 space-y-6"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-xl font-extrabold text-neutral-900">
                Onde Estamos
              </h2>
              <p className="text-sm font-medium text-neutral-700">
                {enderecoExibido()}
              </p>
            </div>
            <a
              href={linkRotaGoogleMaps()}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-neutral-300 px-4 py-2 text-sm font-semibold text-neutral-800 hover:bg-neutral-50 transition w-fit"
            >
              Ver rota no Google Maps
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            <div className="space-y-2 rounded-xl bg-neutral-50 p-4 border border-neutral-100">
              <h3 className="text-sm font-bold text-neutral-900">
                Horários de Atendimento
              </h3>
              <ul className="space-y-2 text-sm text-neutral-600">
                {HORARIOS.map((item) => (
                  <li key={item.dias} className="flex justify-between gap-2">
                    <span className="font-medium text-neutral-800">
                      {item.dias}:
                    </span>
                    <span className="text-right">{item.horario}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2 overflow-hidden rounded-xl border border-neutral-200 h-64">
              <iframe
                title={`Mapa de ${NOME_DA_LOJA}`}
                src={linkMapaIncorporado()}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-neutral-200 bg-white py-6 px-4 text-center text-xs text-neutral-500 space-y-1">
        <p className="font-semibold text-neutral-700">{NOME_DA_LOJA}</p>
        <p>{AVISO_PRECOS}</p>
      </footer>
    </div>
  );
}
