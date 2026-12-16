export const smallFrame = "(max-width: 540px)";
export const portrait = (name: string, compact = false) => `/brand/optimized/${name}-${compact ? 540 : 960}.webp`;
