// Fall recipes
import turkeyPumpkinBowl from "../assets/ground-turkey-pumpkin.jpg";
import eggBroccoliBreakfast from "../assets/egg-and-broccoli-breakfast.jpg";
import pumpkinOatsTurkey from "../assets/pumpkin-oats-turkey.jpg";
import salmonGarden from "../assets/salmon-garden.jpg";
import chickenBlueberry from "../assets/chicken-blueberry-spoonful.jpg";
import beefCarrotQuinoa from "../assets/carrot-beef-quinoa.jpg";
import cottageCheeseMorning from "../assets/cottage-cheese-morning-mix.jpg";
import oatApplesauceCottageCheese from "../assets/oat-applesauce-cottage-cheese.jpg";

// Winter recipes
import newYearsShrimpQuinoa from "../assets/new-years-shrimp-quinoa.jpg";
import duckBrusselsGoji from "../assets/holiday-duck-brussels-goji.jpg";
import winterWhiteFishCauliflowerBarley from "../assets/winter-white-fish-cauliflower-barley.jpg";
import blueChristmasChickenBlueberryQuinoa from "../assets/blue-christmas-chicken-blueberry-quinoa.jpg";
import pinkChristmasTurkeyRaspberryCottageCheese from "../assets/pink-christmas-turkey-raspberry-cottage-cheese.jpg";

import type { Ingredient } from "../types/nutrition";
import { INGREDIENT_LIBRARY } from "./ingredients";

export interface Recipes {
    "id": string;
    "title": string;
    "tags": string[];
    "summary": string;
    "ingredients": Ingredient[];
    "sunnyLiked": boolean;
    "charlieLiked": boolean;
    "image": string;
    "imageAlt": string;
    "prep": string;
}

const recipeList: Recipes[] = [
    {
        "id": "1",
        "title": "Turkey, Pumpkin & Oat Bowl",
        "tags": ["Balanced", "Gentle", "Fall"],
        "summary": "A soft, warming topper for busy weeks, with lean turkey and plain pumpkin for a simple, familiar bowl.",
        "ingredients": [
            ...INGREDIENT_LIBRARY.filter((i) => i.id === "ground-turkey"),
            ...INGREDIENT_LIBRARY.filter((i) => i.id === "pumpkin"),
            ...INGREDIENT_LIBRARY.filter((i) => i.id === "rolled-oats"),
        ],
        "sunnyLiked": true,
        "charlieLiked": true,
        "image": pumpkinOatsTurkey,
        "imageAlt": "Mix of turkey, pumpkin, and oats",
        "prep": "Brown lean ground turkey\nUse plain, canned 100% pure pumpkin puree, never sweetened.\nThoroughly cook oats in plain water and cool before mixing."
    },
    {
        "id": "2",
        "title": "Salmon Garden Topper",
        "tags": [
            "Omega-3",
            "Protein",
            "Fall"
        ],
        "summary": "Flaked salmon paired with cucumber and a small spoonful of cooked rice for hydration and shine.",
        "ingredients": [
            ...INGREDIENT_LIBRARY.filter((i) => i.id === "salmon-fillet" || i.id === "cucumber" || i.id === "white-rice"),
        ],
        "sunnyLiked": true,
        "charlieLiked": true,
        "image": salmonGarden,
        "imageAlt": "Mix of salmon, cucumber, and rice",
        "prep": "Bake or steam the salmon fillet completely until it flakes easily with a fork; carefully check for and remove all tiny bones. Finely dice or puree the cucumber so it is safe to swallow, and use simple, plain boiled white or brown rice without any added seasonings."
    },
    {
        "id": "3",
        "title": "Chicken & Blueberry Spoonful",
        "tags": [
            "Antioxidants",
            "Lean",
            "Fall"
        ],
        "summary": "A bright, small-portion mix of unseasoned boiled chicken, blueberries, and a splash of broth.",
        "ingredients": [
            ...INGREDIENT_LIBRARY.filter((i) => i.id === "chicken-breast" || i.id === "blueberries" || i.id === "broth"),
        ],
        "sunnyLiked": true,
        "charlieLiked": true,
        "image": chickenBlueberry,
        "imageAlt": "Mix of chicken, blueberries, and broth",
        "prep": "Boil the chicken breast thoroughly in plain water until completely cooked through, then shred or dice into small pieces. Rinse fresh blueberries well before tossing them in."
    },
    {
        "id": "4",
        "title": "Beef, Carrot & Quinoa Bowl",
        "tags": [
            "Energy",
            "Fiber",
            "Fall"
        ],
        "summary": "A satisfying topper built from lean beef, finely chopped carrot, and fluffy cooked quinoa.",
        "ingredients": [
            ...INGREDIENT_LIBRARY.filter((i) => i.id === "ground-beef" || i.id === "carrots" || i.id === "quinoa"),
        ],
        "sunnyLiked": true,
        "charlieLiked": false,
        "image": beefCarrotQuinoa,
        "imageAlt": "Mix of beef, carrot and quinoa",
        "prep": "Brown lean ground beef in a pan, draining any excess fat before serving. Steam or finely grate raw carrots to break down the fibrous walls for better nutrient absorption."
    },
    {
        "id": "5",
        "title": "Cottage Cheese Morning Mix",
        "tags": [
            "Calcium",
            "Easy",
            "Fall"
        ],
        "summary": "Low-fat cottage cheese with diced pear and a few hemp hearts for a cool morning topper.",
        "ingredients": [
            ...INGREDIENT_LIBRARY.filter((i) => i.id === "cottage-cheese" || i.id === "pear" || i.id === "hemp-hearts"),
        ],
        "sunnyLiked": false,
        "charlieLiked": true,
        "image": cottageCheeseMorning,
        "imageAlt": "Mix of cottage cheese, pear, and hemp hearts",
        "prep": "Measure out plain, low-sodium cottage cheese. Core the pear completely and cut the flesh into small, bite-sized cubes. Sprinkle the raw hemp hearts over the top right before serving."
    },
    {
        "id": "8",
        "title": "Ground Turkey & Pumpkin Bowl",
        "tags": ["Warming", "Simple", "Fall"],
        "summary": "A basic, hearty blend of lean ground turkey mixed with smooth pumpkin purée and rolled oats.",
        "ingredients": [
            ...INGREDIENT_LIBRARY.filter((i) => i.id === "ground-turkey" || i.id === "pumpkin" || i.id === "rolled-oats"),
        ],
        "sunnyLiked": true,
        "charlieLiked": true,
        "image": turkeyPumpkinBowl,
        "imageAlt": "Mix of cooked ground turkey, plain pumpkin purée, and oats",
        "prep": "Brown lean ground turkey completely. Mix with pure, unsweetened pumpkin purée and water-cooked rolled oats until well integrated."
    },
    {
        "id": "16",
        "title": "Oat, Applesauce, & Cottage Cheese Mix",
        "tags": ["Calcium", "No-Cook", "Fall"],
        "summary": "Low-sodium cottage cheese folded smoothly with plain, sweet applesauce and rolled oats.",
        "ingredients": [
            ...INGREDIENT_LIBRARY.filter((i) => i.id === "cottage-cheese" || i.id === "applesauce" || i.id === "rolled-oats"),
        ],
        "sunnyLiked": false,
        "charlieLiked": true,
        "image": oatApplesauceCottageCheese,
        "imageAlt": "White cottage cheese mixed with translucent applesauce and soft oats",
        "prep": "Use a low-fat, low-sodium plain cottage cheese. Blend with 100% unsweetened pure applesauce and soft, water-soaked or fully cooked rolled oats."
    },
    {
        "id": "17",
        "title": "Egg & Broccoli Breakfast Scramble",
        "tags": ["Protein", "Quick", "Fall"],
        "summary": "A fast morning scramble of a whole cooked egg and fine minces of vibrant steamed broccoli.",
        "ingredients": [
            ...INGREDIENT_LIBRARY.filter((i) => i.id === "egg-whole" || i.id === "broccoli"),
        ],
        "sunnyLiked": true,
        "charlieLiked": true,
        "image": eggBroccoliBreakfast,
        "imageAlt": "Yellow scrambled egg pieces scattered with green minced broccoli",
        "prep": "Scramble a fresh egg thoroughly in a non-stick pan without using butter, oil, or milk. Finely mince steamed broccoli florets and toss together until cool."
    },
    {
        "id": "18",
        "title": "New Year's Shrimp, Quinoa & Green Bean Bowl",
        "tags": ["Celebratory", "Lean", "New Year", "Winter"],
        "summary": "Tender cooked shrimp paired with fluffy quinoa and chopped steamed green beans for a light, festive New Year's Eve topper.",
        "ingredients": [
            ...INGREDIENT_LIBRARY.filter((i) => i.id === "shrimp"),
            ...INGREDIENT_LIBRARY.filter((i) => i.id === "quinoa"),
            ...INGREDIENT_LIBRARY.filter((i) => i.id === "green-beans"),
        ],
        "sunnyLiked": true,
        "charlieLiked": true,
        "image": newYearsShrimpQuinoa,
        "imageAlt": "Cooked pink shrimp with quinoa and chopped green beans in a bowl with New Year's decor in the background",
        "prep": "Boil or steam peeled, deveined shrimp in plain water until pink and fully cooked, removing tails and shells completely.\nSimmer rinsed quinoa in plain water until fluffy and cooled.\nSteam green beans until soft, chop into bite-sized pieces, and toss gently with the shrimp and quinoa."
    },
    {
        "id": "19",
        "title": "Holiday Duck, Brussels Sprouts & Goji Berry Bowl",
        "tags": ["Festive", "Novel Protein", "Winter"],
        "summary": "Tender shredded duck paired with finely chopped, steamed Brussels sprouts and a festive scattering of ruby goji berries for a celebratory winter topper.",
        "ingredients": [
            ...INGREDIENT_LIBRARY.filter((i) => i.id === "duck-breast"),
            ...INGREDIENT_LIBRARY.filter((i) => i.id === "brussels-sprouts"),
            ...INGREDIENT_LIBRARY.filter((i) => i.id === "goji-berries"),
        ],
        "sunnyLiked": true,
        "charlieLiked": true,
        "image": duckBrusselsGoji,
        "imageAlt": "Shredded duck with chopped Brussels sprouts and goji berries in a bowl",
        "prep": "Cook the duck thoroughly without any seasonings, skin, or excess fat, then shred into bite-sized pieces.\nSteam the Brussels sprouts until completely soft and finely chop them for easy digestion.\nSoak unsweetened dried goji berries in warm water for a few minutes to soften, then scatter over the bowl before serving."
    },
    {
        "id": "21",
        "title": "Snowy White Fish, Cauliflower & Barley Bowl",
        "tags": ["Gentle Digestion", "Lean", "Winter"],
        "summary": "Flaked white fish fillet paired with tender steamed cauliflower and hearty cooked barley for a light, snowy-white winter topper.",
        "ingredients": [
            ...INGREDIENT_LIBRARY.filter((i) => i.id === "fish-fillet"),
            ...INGREDIENT_LIBRARY.filter((i) => i.id === "cauliflower"),
            ...INGREDIENT_LIBRARY.filter((i) => i.id === "barley"),
        ],
        "sunnyLiked": true,
        "charlieLiked": true,
        "image": winterWhiteFishCauliflowerBarley,
        "imageAlt": "Flaked white fish with chopped steamed cauliflower and barley in a bowl on a frosted wood table",
        "prep": "Steam or bake a plain white fish fillet until it flakes easily, checking carefully to remove all tiny bones.\nSteam cauliflower florets until completely soft and chop into small, bite-sized pieces.\nSimmer pearl barley in plain water until tender, cool completely, and toss everything together."
    },
    {
        "id": "22",
        "title": "Chicken, Blueberry & Quinoa Bowl",
        "tags": ["Festive", "Lean", "Antioxidants", "Winter"],
        "summary": "Shredded boiled chicken breast paired with plump blueberries and fluffy cooked quinoa for a festive Blue Christmas winter topper.",
        "ingredients": [
            ...INGREDIENT_LIBRARY.filter((i) => i.id === "chicken-breast"),
            ...INGREDIENT_LIBRARY.filter((i) => i.id === "blueberries"),
            ...INGREDIENT_LIBRARY.filter((i) => i.id === "quinoa"),
        ],
        "sunnyLiked": true,
        "charlieLiked": true,
        "image": blueChristmasChickenBlueberryQuinoa,
        "imageAlt": "Shredded chicken breast with plump blueberries and cooked quinoa in a bowl surrounded by blue Christmas ornaments and frosted greenery",
        "prep": "Boil boneless, skinless chicken breast in plain water until thoroughly cooked, then shred into bite-sized strips.\nSimmer rinsed quinoa in plain water until fluffy and cooled.\nRinse fresh blueberries well and fold everything gently together before serving."
    },
    {
        "id": "23",
        "title": "Turkey, Raspberry & Cottage Cheese Bowl",
        "tags": ["Festive", "Probiotics", "Antioxidants", "Winter"],
        "summary": "Lean cooked ground turkey paired with fresh raspberries and creamy cottage cheese for a festive Pink Christmas winter topper.",
        "ingredients": [
            ...INGREDIENT_LIBRARY.filter((i) => i.id === "ground-turkey"),
            ...INGREDIENT_LIBRARY.filter((i) => i.id === "raspberries"),
            ...INGREDIENT_LIBRARY.filter((i) => i.id === "cottage-cheese"),
        ],
        "sunnyLiked": true,
        "charlieLiked": true,
        "image": pinkChristmasTurkeyRaspberryCottageCheese,
        "imageAlt": "Cooked ground turkey with fresh raspberries and cottage cheese in a bowl surrounded by pink Christmas ornaments and frosted greenery",
        "prep": "Brown lean ground turkey thoroughly in a pan without oil or seasonings and allow to cool.\nRinse fresh raspberries well.\nFold the cooled turkey together with plain, low-sodium cottage cheese and fresh raspberries right before serving."
    },
];

export const recipes = [...recipeList].sort((firstRecipe, secondRecipe) => firstRecipe.title.localeCompare(secondRecipe.title));
