import { GET } from "@/api/api";
import { parseMeal } from "@/lib/parseMeal";
import { MealResponse } from "@/types/baseMealResponse";
import Link from "next/link";
import { ArrowLeft, MapPin, Tag } from "lucide-react";
import Footer from "@/app/[section]/footer";

export const dynamic = "force-dynamic";

export default async function MealPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const data = await GET<MealResponse>(`/lookup.php?i=${id}`);
  const meal = data.meals?.[0];

  if (!meal) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center p-10">
        <p className="mb-4 text-xl text-gray-500">Recipe not found</p>
        <Link
          href="/"
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>
      </div>
    );
  }

  const parsed = parseMeal(meal);

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        <div className="sticky top-0 z-10 border-b border-gray-200 bg-white/80 backdrop-blur-sm">
          <div className="mx-auto flex max-w-5xl items-center gap-4 px-4 py-4">
            <Link
              href="/"
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-gray-700 transition hover:bg-gray-100"
            >
              <ArrowLeft className="h-5 w-5" />
              <span className="font-medium">Back</span>
            </Link>
          </div>
        </div>

        <div className="mx-auto max-w-5xl space-y-10 px-4 py-10">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold text-gray-900">{parsed.name}</h1>

            <div className="flex flex-wrap gap-3">
              <span className="flex items-center gap-2 rounded-full bg-orange-100 px-4 py-2 text-sm font-medium text-orange-700">
                <Tag className="h-4 w-4" />
                {parsed.category}
              </span>
              <span className="flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
                <MapPin className="h-4 w-4" />
                {parsed.area}
              </span>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl shadow-lg">
            <img
              src={parsed.thumbnail}
              alt={parsed.name}
              className="w-full object-cover transition hover:scale-105"
            />
          </div>

          <section>
            <h2 className="mb-6 text-2xl font-semibold text-gray-900">
              Ingredients
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {parsed.ingredients.map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-800">
                  <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-gray-200 text-xs font-semibold text-gray-700">
                    {i + 1}
                  </span>
                  <span>
                    <span className="font-medium">{item.measure}</span>{" "}
                    {item.ingredient}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="mb-6 text-2xl font-semibold text-gray-900">
              Instructions
            </h2>
            <div className="space-y-5">
              {parsed.instructions.map((step, i) => (
                <div key={i} className="flex gap-4">
                  <p className="flex-1 pt-1 leading-relaxed text-gray-700">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {parsed.youtubeId && (
            <section>
              <h2 className="mb-6 text-2xl font-semibold text-gray-900">
                Video Tutorial
              </h2>
              <div className="overflow-hidden rounded-xl shadow-lg">
                <iframe
                  className="aspect-video w-full"
                  src={`https://www.youtube.com/embed/${parsed.youtubeId}`}
                  allowFullScreen
                />
              </div>
            </section>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
