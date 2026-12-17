import { useState } from "react";
import { PageHeading } from "../components/PageHeading";
import { RecipeCard } from "../components/RecipeCard";
import { recipes } from "../data/recipes";
import { getCurrentSeason, orderRecipesBySeason, SEASONS } from "../helpers/recipe-season";
import { useRecipeBuilder } from "../hooks/useRecipeBuilder";

const filters = ["All", ...SEASONS] as const;
type SeasonFilter = (typeof filters)[number];

export const Recipes = () => {
    const buildRecipe = useRecipeBuilder();
    const [selectedSeason, setSelectedSeason] = useState<SeasonFilter>("All");
    const orderedRecipes = orderRecipesBySeason(recipes, getCurrentSeason());
    const filteredRecipes = selectedSeason === "All"
        ? orderedRecipes
        : orderedRecipes.filter((recipe) => recipe.tags.includes(selectedSeason));

    return (
        <main className="mx-auto w-full max-w-4xl pb-20" aria-labelledby="recipes-title">
            <div
                className="flex flex-col gap-8 sm:rounded-2xl sm:border border-stone-900/10 sm:bg-white/70 shadow-[0_8px_28px_rgba(28,25,23,0.08)] sm:px-10 sm:py-10"
            >
                <PageHeading title="Whole Food Topper Recipes" subtitle="Kitchen Notes" headingId="recipes-title" />
                <fieldset className="flex flex-col items-center gap-2">
                    <legend className="hidden w-full text-center text-[10px] font-black tracking-[0.18em] text-stone-700 uppercase">
                        Filter by season
                    </legend>
                    <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Recipe seasons">
                        {filters.map((season) => (
                            <button
                                key={season}
                                type="button"
                                aria-pressed={selectedSeason === season}
                                onClick={() => setSelectedSeason(season)}
                                className={`cursor-pointer rounded-full border px-4 py-2 text-[10px] font-black tracking-[0.14em] uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 focus-visible:ring-offset-2 ${selectedSeason === season
                                    ? "border-amber-700 bg-amber-700 text-amber-50 shadow-[0_3px_10px_rgba(120,53,15,0.2)]"
                                    : "border-stone-900/15 bg-white/70 text-stone-700 hover:border-amber-700/40 hover:bg-amber-50"
                                    }`}
                            >
                                {season}
                            </button>
                        ))}
                    </div>
                </fieldset>
                {filteredRecipes.length > 0 ? (
                    <section className="grid grid-cols-1 gap-5 lg:grid-cols-1" aria-label="Recipe posts">
                        {filteredRecipes.map((recipe) => <RecipeCard key={recipe.id} recipe={recipe} onBuild={buildRecipe} />)}
                    </section>
                ) : (
                    <p className="rounded-xl border border-stone-900/10 bg-white/60 px-5 py-8 text-center text-sm text-stone-600" role="status">
                        No recipes tagged for {selectedSeason.toLowerCase()} yet.
                    </p>
                )}
            </div>
        </main>
    );
};
