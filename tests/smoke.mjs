import {scoreIngredients,routine} from "../packages/core/score.mjs";
const good=scoreIngredients("water, niacinamide, ceramide, glycerin");
console.assert(good.fit>=90,"good product should score high");
const bad=scoreIngredients("fragrance, alcohol denat, mercury");
console.assert(bad.fit<20,"bad product should score low");
console.assert(routine("Oily","Pimples / acne").steps.length===4);
console.log("SMOKE OK",good.fit,bad.fit);
