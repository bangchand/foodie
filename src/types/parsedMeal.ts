export interface ParsedMeal {
  id: string;
  name: string;
  category: string;
  area: string;
  thumbnail: string;
  youtubeId: string | null;

  ingredients: {
    ingredient: string;
    measure: string;
  }[];

  instructions: string[];
}
