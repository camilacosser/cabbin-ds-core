/**
 * Join class strings, dropping falsy entries. Shared across components —
 * previously duplicated locally in Button, extracted here once a second
 * component needed it.
 */
export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}
