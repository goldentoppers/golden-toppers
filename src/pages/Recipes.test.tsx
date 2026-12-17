import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { Recipes } from "./Recipes";
import { recipes } from "../data/recipes";
import type { Recipes as Recipe } from "../data/recipes";

vi.mock("../components/RecipeCard", () => ({
    RecipeCard: ({ recipe }: { recipe: Recipe }) => (
        <article>
            <h2>{recipe.title}</h2>
            {recipe.tags.map((tag) => <span key={tag}>{tag}</span>)}
        </article>
    ),
}));

describe("Recipes page seasonal filters", () => {
    it("shows All first and selected by default, then filters by season", () => {
        render(
            <MemoryRouter>
                <Recipes />
            </MemoryRouter>,
        );

        const seasonButtons = screen.getAllByRole("button");
        expect(seasonButtons.map((button) => button.textContent?.trim())).toEqual([
            "All",
            "Fall",
            "Winter",
            "Spring",
            "Summer",
        ]);
        expect(seasonButtons[0]).toHaveAttribute("aria-pressed", "true");

        const recipeCards = screen.getAllByRole("article");
        expect(recipeCards).toHaveLength(recipes.length);

        fireEvent.click(screen.getByRole("button", { name: "Winter" }));

        expect(screen.getAllByRole("article")).toHaveLength(recipes.filter((r) => r.tags.includes("Winter")).length);


        fireEvent.click(screen.getByRole("button", { name: "Fall" }));
        expect(screen.getAllByRole("article")).toHaveLength(recipes.filter((r) => r.tags.includes("Fall")).length);

        fireEvent.click(screen.getByRole("button", { name: "All" }));
        expect(screen.getAllByRole("article")).toHaveLength(recipes.length);
    });
});
