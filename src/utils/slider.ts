export const scrollByCard = (
trackRef: React.RefObject<HTMLDivElement | null>,
dir: "left" | "right",
options?: {
cardClass?: string;
gap?: number;
fallbackStep?: number;
}
) => {
const el = trackRef.current;
if (!el) return;

const { cardClass = "", gap = 24, fallbackStep = 320 } = options || {};

const card = cardClass
? (el.querySelector(`.${cardClass}`) as HTMLElement | null)
: (el.firstElementChild as HTMLElement | null);

const step = card ? card.offsetWidth + gap : fallbackStep;

el.scrollBy({
left: dir === "left" ? -step : step,
behavior: "smooth",
});
};
