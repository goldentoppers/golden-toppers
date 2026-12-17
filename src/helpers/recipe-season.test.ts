import { describe, expect, it } from "vitest";
import { getCurrentSeason, orderRecipesBySeason } from "./recipe-season";

describe("getCurrentSeason", () => {
    it.each([
        { month: 0, season: "Winter" },
        { month: 1, season: "Winter" },
        { month: 2, season: "Spring" },
        { month: 3, season: "Spring" },
        { month: 4, season: "Spring" },
        { month: 5, season: "Summer" },
        { month: 6, season: "Summer" },
        { month: 7, season: "Summer" },
        { month: 8, season: "Fall" },
        { month: 9, season: "Fall" },
        { month: 10, season: "Fall" },
        { month: 11, season: "Winter" },
    ])("classifies month $month as $season", ({ month, season }) => {
        expect(getCurrentSeason(new Date(2026, month, 15))).toBe(season);
    });
});

describe("orderRecipesBySeason", () => {
    const recipes = [
        { title: "Zebra Winter", tags: ["Winter"] },
        { title: "Delta Fall", tags: ["Fall"] },
        { title: "Beta Winter", tags: ["Winter"] },
        { title: "Cherry Spring", tags: ["Spring"] },
        { title: "Alpha Summer", tags: ["Summer"] },
        { title: "No Season", tags: ["Protein"] },
        { title: "Alpha Fall", tags: ["Fall"] },
    ];

    it("starts with the current season and sorts alphabetically within each season", () => {
        expect(orderRecipesBySeason(recipes, "Winter").map((recipe) => recipe.title)).toEqual([
            "Beta Winter",
            "Zebra Winter",
            "Cherry Spring",
            "Alpha Summer",
            "Alpha Fall",
            "Delta Fall",
            "No Season",
        ]);
    });

    it("rotates the season order when the current season changes", () => {
        expect(orderRecipesBySeason(recipes, "Spring").map((recipe) => recipe.title)).toEqual([
            "Cherry Spring",
            "Alpha Summer",
            "Alpha Fall",
            "Delta Fall",
            "Beta Winter",
            "Zebra Winter",
            "No Season",
        ]);
    });
});
