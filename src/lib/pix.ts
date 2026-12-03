/**
 * Gera o "Pix Copia e Cola" (BR Code / EMV) estático com valor.
 * Pagamento cai direto na conta do casal: taxa zero para pessoa física.
 * Spec: Manual de Padrões para Iniciação do Pix (BCB).
 */
const tlv = (id: string, value: string) => id + String(value.length).padStart(2, "0") + value;

const sanitize = (s: string, max: number) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Za-z0-9 ]/g, "").toUpperCase().slice(0, max);

function crc16(payload: string): string {
  let crc = 0xffff;
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

export function buildPixPayload(opts: {
  chave: string;
  nome: string;
  cidade: string;
  valor?: number;
  txid?: string;
  descricao?: string;
}): string {
  const gui = tlv("00", "br.gov.bcb.pix") + tlv("01", opts.chave.trim()) +
    (opts.descricao ? tlv("02", sanitize(opts.descricao, 40)) : "");
  const txid = (opts.txid ?? "***").replace(/[^A-Za-z0-9*]/g, "").slice(0, 25) || "***";
  let p =
    tlv("00", "01") +
    tlv("26", gui) +
    tlv("52", "0000") +
    tlv("53", "986") +
    (opts.valor && opts.valor > 0 ? tlv("54", opts.valor.toFixed(2)) : "") +
    tlv("58", "BR") +
    tlv("59", sanitize(opts.nome, 25)) +
    tlv("60", sanitize(opts.cidade, 15)) +
    tlv("62", tlv("05", txid)) +
    "6304";
  return p + crc16(p);
}
