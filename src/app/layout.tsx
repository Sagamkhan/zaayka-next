import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import { LanguageProvider } from '@/context/LanguageContext';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-poppins',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.zaayka.in'),
  title: 'Zaayka (zaayka.in) — Royal Indian Cuisine, Custom Thali & Authentic Recipes',
  description:
    "Explore Zaayka's interactive royal thali builder, 3D flipping menu book, authentic Indian recipes with serving calculators, and instant table reservations.",
  alternates: {
    canonical: 'https://www.zaayka.in/',
  },
  openGraph: {
    title: 'Zaayka (zaayka.in) — Royal Indian Cuisine, Custom Thali & Authentic Recipes',
    description:
      "Explore Zaayka's interactive royal thali builder, 3D flipping menu book, authentic Indian recipes with serving calculators, and instant table reservations.",
    url: 'https://www.zaayka.in/',
    siteName: 'Zaayka',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/images/hero/shahi-hyderabadi-biryani.webp',
        width: 1200,
        height: 750,
        alt: 'Zaayka Royal Indian Cuisine Signature Platter',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zaayka (zaayka.in) — Royal Indian Cuisine, Custom Thali & Authentic Recipes',
    description:
      "Explore Zaayka's interactive royal thali builder, 3D flipping menu book, authentic Indian recipes with serving calculators, and instant table reservations.",
    images: ['/images/hero/shahi-hyderabadi-biryani.webp'],
  },
};

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Restaurant',
      '@id': 'https://www.zaayka.in/#restaurant',
      name: 'Zaayka',
      url: 'https://www.zaayka.in/',
      image: 'https://www.zaayka.in/images/hero/shahi-hyderabadi-biryani.webp',
      servesCuisine: ['Indian', 'North Indian', 'Hyderabadi', 'Mughlai'],
      priceRange: '₹₹',
      telephone: '+91-98765-43210',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Connaught Courtyard',
        addressLocality: 'New Delhi',
        addressCountry: 'IN',
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Sunday',
          ],
          opens: '12:00',
          closes: '23:30',
        },
      ],
      acceptsReservations: 'True',
    },
    {
      '@type': 'Recipe',
      '@id': 'https://www.zaayka.in/#shahi-paneer-recipe',
      name: 'Shahi Paneer: Restaurant-Style Gravy at Home',
      description:
        'Silky cashew-tomato gravy gently infused with green cardamom, saffron milk, and melt-in-mouth malai paneer.',
      image: 'https://www.zaayka.in/images/hero/paneer-tikka-masala.webp',
      author: {
        '@type': 'Organization',
        name: 'Zaayka Kitchen',
      },
      prepTime: 'PT15M',
      cookTime: 'PT10M',
      totalTime: 'PT25M',
      recipeYield: '4 servings',
      recipeCategory: 'Main Course',
      recipeCuisine: 'Indian',
      recipeIngredient: [
        '300 g Fresh Malai Paneer (cubed)',
        '4 pcs Ripe Tomatoes',
        '18 pcs Whole Cashews (soaked warm)',
        '2 tbsp Salted Butter + Desi Ghee',
        '3 tbsp Fresh Cream',
        '1 tsp Kashmiri Red Chilli Powder',
        '1 tsp Roasted Kasuri Methi',
      ],
      recipeInstructions: [
        {
          '@type': 'HowToStep',
          position: 1,
          text: 'Simmer tomatoes, soaked cashews, ginger, and green cardamom in water until soft, then blend silky smooth and strain.',
        },
        {
          '@type': 'HowToStep',
          position: 2,
          text: 'Melt butter and ghee on low flame and bloom Kashmiri red chilli powder for 15 seconds.',
        },
        {
          '@type': 'HowToStep',
          position: 3,
          text: 'Simmer strained puree 6 to 8 minutes until velvety.',
        },
        {
          '@type': 'HowToStep',
          position: 4,
          text: 'Fold in paneer cubes, cream, and crushed roasted kasuri methi; serve hot.',
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="min-h-screen bg-cream text-charcoal font-sans antialiased selection:bg-saffron/20 selection:text-maroon">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
        <LanguageProvider>
          <Navbar />
          <main>{children}</main>
        </LanguageProvider>
      </body>
    </html>
  );
}
