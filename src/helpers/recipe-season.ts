import type { Recipes } from "../data/recipes";

export const SEASONS = ["Fall", "Winter", "Spring", "Summer"] as const;
export type Season = (typeof SEASONS)[number];

const seasonCycle: readonly Season[] = ["Spring", "Summer", "Fall", "Winter"];

export const getCurrentSeason = (date: Date = new Date()): Season => {
    const month = date.getMonth();
    if (month === 11 || month <= 1) return "Winter";
    if (month <= 4) return "Spring";
    if (month <= 7) return "Summer";
    return "Fall";
};

export const orderRecipesBySeason = <T extends Pick<Recipes, "title" | "tags">>(
    recipes: readonly T[],
    currentSeason: Season,
): T[] => {
    const currentSeasonIndex = seasonCycle.indexOf(currentSeason);
    const seasonPriority = [
        ...seasonCycle.slice(currentSeasonIndex),
        ...seasonCycle.slice(0, currentSeasonIndex),
    ];

    return [...recipes].sort((firstRecipe, secondRecipe) => {
        const firstSeasonIndex = seasonPriority.findIndex((season) => firstRecipe.tags.includes(season));
        const secondSeasonIndex = seasonPriority.findIndex((season) => secondRecipe.tags.includes(season));
        const firstRank = firstSeasonIndex === -1 ? seasonPriority.length : firstSeasonIndex;
        const secondRank = secondSeasonIndex === -1 ? seasonPriority.length : secondSeasonIndex;

        return firstRank - secondRank || firstRecipe.title.localeCompare(secondRecipe.title);
    });
};
