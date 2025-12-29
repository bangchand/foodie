# 🍽️ Foodie - Recipe Discovery App

A modern, beautiful recipe discovery application built with Next.js 15 and powered by TheMealDB API. Explore thousands of recipes from around the world, filter by categories and cuisines, and find your next favorite dish.

![Next.js](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8)

## ✨ Features

- 🔍 **Browse Recipes** - Discover thousands of recipes with beautiful card layouts
- 🏷️ **Category Filter** - Filter dishes by categories (Beef, Chicken, Seafood, etc.)
- 🌍 **Cuisine Filter** - Explore recipes from different countries and regions
- 📱 **Responsive Design** - Seamlessly works on desktop, tablet, and mobile
- 🎨 **Modern UI** - Clean, contemporary interface with smooth animations
- 🎬 **Video Tutorials** - Watch cooking videos directly in the app
- ⚡ **Fast Performance** - Built with Next.js 15 App Router for optimal speed

## 🚀 Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **API:** [TheMealDB](https://www.themealdb.com/api.php)
- **Image Optimization:** Next.js Image Component
- **Font:** Manrope (Google Fonts)

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/foodie-app.git
cd foodie-app
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🏗️ Project Structure

```
foodie-app/
├── app/
│   ├── recipe/[id]/          # Recipe detail page
│   ├── layout.tsx            # Root layout
│   ├── page.tsx              # Home page
│   └── globals.css           # Global styles
├── components/
│   ├── CategorySection.tsx   # Category filter component
│   ├── CountrySection.tsx    # Country filter component
│   ├── MealsSection.tsx      # Recipe grid component
│   ├── Navbar.tsx            # Navigation bar
│   └── Footer.tsx            # Footer component
├── context/
│   └── filterContext.tsx     # Filter state management
├── api/
│   └── api.ts                # API utilities
├── lib/
│   ├── parseMeal.ts          # Meal data parser
│   └── areaToCountry.ts      # Country code mapping
└── types/
    ├── meal.ts               # Meal type definitions
    └── baseMealResponse.ts   # API response types
```

## 🎯 Key Features Explained

### Filter System
The app uses React Context API to manage filter state across components. Users can filter recipes by:
- **Categories**: Beef, Chicken, Dessert, Lamb, Miscellaneous, Pasta, Pork, Seafood, Side, Starter, Vegan, Vegetarian, Breakfast, Goat
- **Cuisines**: American, British, Canadian, Chinese, Croatian, Dutch, Egyptian, Filipino, French, Greek, Indian, Irish, Italian, Jamaican, Japanese, Kenyan, Malaysian, Mexican, Moroccan, Polish, Portuguese, Russian, Spanish, Thai, Tunisian, Turkish, Ukrainian, Vietnamese

### Scroll Animations
Recipe cards feature smooth fade-in and slide-up animations powered by Intersection Observer API, creating an engaging user experience.

### Responsive Design
- Mobile-first approach
- Horizontal scrolling filters on mobile
- Grid layout adapts from 2 columns (mobile) to 4 columns (desktop)
- Touch-friendly interactions

## 🌐 API Integration

This app uses TheMealDB API with the following endpoints:

- `GET /random.php` - Lookup a random single meal
- `GET /list.php?c=list` - List all categories
- `GET /list.php?a=list` - List all areas/cuisines
- `GET /filter.php?c={category}` - Filter by category
- `GET /filter.php?a={area}` - Filter by area
- `GET /lookup.php?i={id}` - Get meal details by ID

## 🎨 Design Philosophy

- **Clean & Minimal**: Focus on content with minimal distractions
- **Modern Aesthetics**: Contemporary UI patterns and smooth transitions
- **User-Centric**: Intuitive navigation and clear visual hierarchy
- **Performance First**: Optimized images, lazy loading, and efficient rendering

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Recipe data provided by [TheMealDB](https://www.themealdb.com/)
- Country flags from [FlagCDN](https://flagcdn.com/)
- Icons by [Lucide](https://lucide.dev/)

## 👨‍💻 Author

Made with ❤️ by Chandra Kusuma

## 🔗 Links

- [Live Demo](#)
- [API Documentation](https://www.themealdb.com/api.php)
- [Report Bug](https://github.com/yourusername/foodie-app/issues)
- [Request Feature](https://github.com/yourusername/foodie-app/issues)

---

**Note:** This is a free educational project using TheMealDB's free tier API. Consider supporting TheMealDB on [Patreon](https://www.patreon.com/thedatadb) if you use this extensively.