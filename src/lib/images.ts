export type PostImageVariant = "card" | "cover" | "hero";

type PostImagePreset = {
  width: number;
  widths: number[];
  sizes: string;
};

export const POST_IMAGE_PRESETS = {
  card: {
    width: 720,
    widths: [224, 360, 720, 1280],
    // 768px 미만은 가로형 행의 112px 썸네일, 768~1023px은 2열, 그 이상은 3열 카드
    sizes: "(max-width: 767px) 112px, (max-width: 1023px) calc(50vw - 22px), 330px",
  },
  cover: {
    width: 768,
    widths: [384, 768, 1152, 1536],
    sizes: "(max-width: 788px) calc(100vw - 20px), 768px",
  },
  hero: {
    width: 1024,
    widths: [480, 768, 1024, 1536],
    sizes: "(max-width: 1024px) calc(100vw - 20px), 1024px",
  },
} satisfies Record<PostImageVariant, PostImagePreset>;

export const POST_IMAGE_FORMAT = "webp";
export const POST_IMAGE_QUALITY = 80;
