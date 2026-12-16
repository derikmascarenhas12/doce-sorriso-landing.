/**
 * Informações da Doce Sorriso usadas em toda a página.
 * Edite aqui para atualizar contato, endereço e horários.
 */

export const NOME_DA_LOJA = "Doce Sorriso";

export const WHATSAPP_NUMERO = "5561986094847";
export const WHATSAPP_EXIBICAO = "(61) 98609-4847";
export const MENSAGEM_PADRAO =
  "Olá! Vi o site da Doce Sorriso e gostaria de fazer uma encomenda (valores sujeitos a confirmação).";

export const INSTAGRAM_USUARIO = "@doce.sorrriso";
export const INSTAGRAM_URL = "https://www.instagram.com/doce.sorrriso/";

export const AVISO_PRECOS =
  "Valores de referência / provisórios — confirme o preço final e a disponibilidade pelo WhatsApp.";

/**
 * Endereço exato (rua, quadra, número). Deixe vazio enquanto não for informado:
 * a página mostra apenas o bairro.
 */
export const ENDERECO_EXATO = "";
export const BAIRRO_CIDADE = "Riacho Fundo II - Brasília/DF";
const BAIRRO_PARA_BUSCA = "Riacho Fundo II, Brasília - DF";

export const HORARIOS = [
  { dias: "Segunda a sexta", horario: "das 9h às 18h" },
  { dias: "Sábado", horario: "das 9h às 14h" },
  { dias: "Domingo", horario: "encomendas combinadas pelo WhatsApp" },
] as const;

export function linkWhatsApp(mensagem: string = MENSAGEM_PADRAO): string {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;
}

export function linkEncomenda(nomeDoProduto: string): string {
  return linkWhatsApp(
    `Olá! Vi o site da Doce Sorriso e gostaria de encomendar: ${nomeDoProduto} (a confirmar valor final).`,
  );
}

export function enderecoExibido(enderecoExato: string = ENDERECO_EXATO): string {
  const exato = enderecoExato.trim();
  return exato ? `${exato} - ${BAIRRO_CIDADE}` : BAIRRO_CIDADE;
}

function consultaDoMapa(enderecoExato: string): string {
  const exato = enderecoExato.trim();
  return encodeURIComponent(exato ? `${exato}, ${BAIRRO_PARA_BUSCA}` : BAIRRO_PARA_BUSCA);
}

export function linkRotaGoogleMaps(enderecoExato: string = ENDERECO_EXATO): string {
  return `https://www.google.com/maps/search/?api=1&query=${consultaDoMapa(enderecoExato)}`;
}

export function linkMapaIncorporado(enderecoExato: string = ENDERECO_EXATO): string {
  return `https://www.google.com/maps?q=${consultaDoMapa(enderecoExato)}&output=embed`;
}

export function formatarPreco(valor: number): string {
  return `R$ ${valor.toFixed(2).replace(".", ",")}`;
}

export const ITENS_DO_MENU = [
  { rotulo: "Início", alvo: "inicio" },
  { rotulo: "Cardápio", alvo: "cardapio" },
  { rotulo: "Especiais de Natal", alvo: "especiais-de-natal" },
  { rotulo: "Instagram", alvo: "instagram" },
  { rotulo: "Onde Estamos", alvo: "onde-estamos" },
] as const;
