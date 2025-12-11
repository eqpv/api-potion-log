/**
 * Validador de código de acesso para download
 * Código válido: POTION-73233-ACESS
 */

const VALID_CODE = 'POTION-73233-ACESS';

export function validateAccessCode(code: string): boolean {
  return code.toUpperCase().trim() === VALID_CODE;
}
