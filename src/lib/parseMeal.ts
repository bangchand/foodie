import { Meal } from "@/types/meal";
import { ParsedMeal } from "@/types/parsedMeal";

export function parseMeal(meal: Meal): ParsedMeal {
  const ingredients = [];

  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}` as keyof Meal];
    const measure = meal[`strMeasure${i}` as keyof Meal];

    if (ingredient && ingredient.trim()) {
      ingredients.push({
        ingredient,
        measure: measure ?? "",
      });
    }
  }

  return {
    id: meal.idMeal,
    name: meal.strMeal,
    category: meal.strCategory,
    area: meal.strArea,
    thumbnail: meal.strMealThumb,
    youtubeId: meal.strYoutube
      ? meal.strYoutube.split("v=")[1]
      : null,

    ingredients,
    instructions: meal.strInstructions
      ? meal.strInstructions.split("\r\n")
      : [],
  };
}
