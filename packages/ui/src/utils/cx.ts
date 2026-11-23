/** Junta listas de ids (aria-describedby, aria-labelledby), ignorando vazios. Para classes, use `cn`. */
export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}
