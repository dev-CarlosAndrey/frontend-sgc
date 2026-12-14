// Telefone: a máscara é só visual. O backend recebe apenas dígitos com o DDI 55 (ex.: 5585999999999),
// o mesmo formato do número que chega pelo WhatsApp — o backend procura o usuário com igualdade exata
// do telefone (findByPhone) e manda a notificação para esses dígitos, então formatado lá ele quebraria.

const COUNTRY_CODE = '55';

// Dígitos nacionais (DDD + número), sem o DDI. Só remove o 55 quando sobra mais que um número
// nacional (12+ dígitos), para não confundir com o DDD 55.
function nationalDigits(value: string | null | undefined): string {
  const digits = (value ?? '').replace(/\D/g, '');
  const national = digits.length >= 12 && digits.startsWith(COUNTRY_CODE) ? digits.slice(2) : digits;
  return national.slice(0, 11);
}

// Formata enquanto digita: (85) 3691-0000 ou (85) 99999-9999
export function maskPhone(value: string | null | undefined): string {
  const d = nationalDigits(value);
  if (d.length === 0) return '';
  if (d.length <= 2) return `(${d}`;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

// Para exibir em tela: formata quando é um número brasileiro completo, senão mostra como veio
export function formatPhone(value: string | null | undefined): string {
  if (!value) return '';
  return isValidPhone(value) ? maskPhone(value) : value;
}

// Fixo (10 dígitos) ou celular (11 dígitos), com DDD
export function isValidPhone(value: string | null | undefined): boolean {
  const length = nationalDigits(value).length;
  return length === 10 || length === 11;
}

// Valor enviado à API: 55 + DDD + número, só dígitos; vazio vira null
export function toApiPhone(value: string | null | undefined): string | null {
  const d = nationalDigits(value);
  return d ? COUNTRY_CODE + d : null;
}
