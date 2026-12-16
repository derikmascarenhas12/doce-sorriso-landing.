/**
 * Cardápio da Doce Sorriso.
 * Para editar: altere nome, descrição, etiqueta ou preço abaixo.
 * Para colocar uma foto real, preencha "foto" com o endereço da imagem;
 * sem foto, o cartão mostra um fundo rosa de reserva.
 * Nota: valores de referência / provisórios para confirmação no WhatsApp.
 */

export type Produto = {
  nome: string;
  descricao: string;
  etiqueta: string;
  corDaEtiqueta: "rosa" | "azul";
  /** Preço inicial em reais (ex.: 2.4 vira "R$ 2,40"). */
  precoAPartirDe: number;
  unidadeRotulo?: string;
  foto?: string;
};

export type Categoria = {
  id: string;
  titulo: string;
  tituloCurto: string;
  produtos: Produto[];
};

export const CARDAPIO: Categoria[] = [
  {
    id: "brigadeiros-gourmet",
    titulo: "Brigadeiros Gourmet",
    tituloCurto: "Brigadeiros",
    produtos: [
      {
        nome: "Docinhos Artesanais (mín. 25 un.)",
        etiqueta: "Valor de Referência",
        corDaEtiqueta: "rosa",
        precoAPartirDe: 2.4,
        unidadeRotulo: "cada (mín. 25 un. / R$ 60,00)",
        descricao:
          "Docinhos feitos à mão com pedido mínimo de 25 unidades (R$ 60,00). Valor de referência sujeito a confirmação no WhatsApp.",
      },
      {
        nome: "Caixa Presente Clássica",
        etiqueta: "Mais Pedido",
        corDaEtiqueta: "rosa",
        precoAPartirDe: 28,
        unidadeRotulo: "a confirmar",
        descricao:
          "Brigadeiros cremosos de chocolate belga, enrolados à mão e finalizados com granulado de verdade.",
      },
      {
        nome: "Caixa Sabores Especiais",
        etiqueta: "Novidade",
        corDaEtiqueta: "azul",
        precoAPartirDe: 34,
        unidadeRotulo: "a confirmar",
        descricao:
          "Ninho com Nutella, pistache, maracujá e beijinho de coco gourmet em uma caixa para presentear.",
      },
      {
        nome: "Brigadeiro de Colher Gourmet",
        etiqueta: "Favorito da Casa",
        corDaEtiqueta: "rosa",
        precoAPartirDe: 12,
        unidadeRotulo: "a confirmar",
        descricao:
          "Aquele sabor de infância em um potinho, cremoso, intenso e feito na hora.",
      },
      {
        nome: "Mini Caixa Lembrancinha",
        etiqueta: "Ideal para Festas",
        corDaEtiqueta: "azul",
        precoAPartirDe: 9,
        unidadeRotulo: "a confirmar",
        descricao:
          "Pequenas caixas com 4 brigadeiros, perfeitas para lembrancinhas de aniversários e eventos.",
      },
    ],
  },
  {
    id: "doces-artesanais",
    titulo: "Doces Artesanais & Sobremesas",
    tituloCurto: "Doces & Sobremesas",
    produtos: [
      {
        nome: "Copo da Felicidade",
        etiqueta: "Queridinho",
        corDaEtiqueta: "rosa",
        precoAPartirDe: 18,
        unidadeRotulo: "a confirmar",
        descricao:
          "Camadas de bolo fofinho, creme sedoso, calda e coberturas generosas. Um doce completo na colher.",
      },
      {
        nome: "Trufas Artesanais",
        etiqueta: "Recheio Cremoso",
        corDaEtiqueta: "azul",
        precoAPartirDe: 4.5,
        unidadeRotulo: "a confirmar",
        descricao:
          "Casquinha crocante de chocolate com recheios macios e sabores marcantes.",
      },
      {
        nome: "Doces para Festas (cento)",
        etiqueta: "Encomenda",
        corDaEtiqueta: "rosa",
        precoAPartirDe: 120,
        unidadeRotulo: "a confirmar",
        descricao:
          "Brigadeiros, beijinhos e cajuzinhos em forminhas, com acabamento caprichado para a sua mesa de festa.",
      },
      {
        nome: "Sobremesa do Dia",
        etiqueta: "Edição Limitada",
        corDaEtiqueta: "azul",
        precoAPartirDe: 15,
        unidadeRotulo: "a confirmar",
        descricao:
          "Uma sobremesa especial preparada em pequenas quantidades. Consulte a disponibilidade.",
      },
    ],
  },
  {
    id: "especiais-de-natal",
    titulo: "Especiais de Natal & Datas Comemorativas",
    tituloCurto: "Natal",
    produtos: [
      {
        nome: "Sobremesa Natalina de Colher",
        etiqueta: "Natal",
        corDaEtiqueta: "rosa",
        precoAPartirDe: 49.9,
        unidadeRotulo: "a confirmar",
        descricao:
          "Edição especial de Natal para comer de colher, com recheios cremosos e finalização festiva.",
      },
      {
        nome: "Kit Degustação Natalino",
        etiqueta: "Para Presentear",
        corDaEtiqueta: "azul",
        precoAPartirDe: 39.9,
        unidadeRotulo: "a confirmar",
        descricao:
          "Seleção dos nossos melhores doces em uma embalagem especial para celebrar e presentear no Natal.",
      },
      {
        nome: "Lembrança Personalizada",
        etiqueta: "Personalizado",
        corDaEtiqueta: "rosa",
        precoAPartirDe: 8,
        unidadeRotulo: "a confirmar",
        descricao:
          "Festas de fim de ano, aniversários e lembranças especiais. Feito com o seu toque e carinho.",
      },
      {
        nome: "Cesta de Natal",
        etiqueta: "Presente Completo",
        corDaEtiqueta: "azul",
        precoAPartirDe: 89.9,
        unidadeRotulo: "a confirmar",
        descricao:
          "Doces artesanais organizados em uma cesta especial, pronta para presentear nas festas de Natal.",
      },
    ],
  },
];
