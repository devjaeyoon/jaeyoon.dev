import { describe, expect, it } from "vitest";

import { estimateReadingMinutes } from "@/lib/readingTime";

describe("estimateReadingMinutes", () => {
  it("공백을 뺀 500자까지는 1분, 501자부터는 2분으로 계산한다", () => {
    expect(estimateReadingMinutes("가".repeat(500))).toBe(1);
    expect(estimateReadingMinutes("가".repeat(501))).toBe(2);
    expect(estimateReadingMinutes(`${"가 ".repeat(500)}`)).toBe(1);
  });

  it("빈 본문도 1분으로 계산한다", () => {
    expect(estimateReadingMinutes("")).toBe(1);
  });

  it("코드 블록·import·이미지·태그·마크다운 기호는 글자 수에서 뺀다", () => {
    const body = [
      'import Chart from "./Chart.astro";',
      "## 제목",
      "```js",
      "x".repeat(2000),
      "```",
      "![대체 텍스트](./cover.png)",
      "<Chart data={[1, 2, 3]} />",
      "&nbsp;**본문**과 [링크](https://example.com)",
    ].join("\n");

    // 남는 글자: 제목(2) + 본문(2) + 과(1) + 링크(2) = 7자
    expect(estimateReadingMinutes(body)).toBe(1);
    expect(estimateReadingMinutes(`${body}\n${"가".repeat(494)}`)).toBe(2);
  });
});
