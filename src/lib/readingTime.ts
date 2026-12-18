// 한국어 글을 1분에 500자(공백 제외) 읽는다고 보고 계산한 대략적인 값이다.
const CHARS_PER_MINUTE = 500;

/**
 * MDX 본문에서 코드 블록·import/export·이미지·태그·마크다운 기호를 빼고 남은 글자 수로 읽는 시간(분)을 어림한다.
 */
export function estimateReadingMinutes(markdown: string): number {
  const text = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/^\s*(import|export)\s.*$/gm, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z]+;/g, " ")
    .replace(/[#>*_`~|]/g, " ");
  const charCount = text.replace(/\s/g, "").length;

  return Math.max(1, Math.ceil(charCount / CHARS_PER_MINUTE));
}
