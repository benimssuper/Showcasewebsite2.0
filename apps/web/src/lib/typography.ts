/**
 * Keeps a number on the same line as the per cent sign or word after it
 * ("14 dagar", "25 %", "15 minuter"), by turning that one space into a
 * non-breaking space. Applied when the page is rendered, so that the texts in
 * src/content/copy.ts stay plain and the mailto subject gets ordinary spaces.
 */
export function keepTogether(text: string): string {
  return text.replace(/(\d) (?=[%\p{L}])/gu, '$1 ');
}
