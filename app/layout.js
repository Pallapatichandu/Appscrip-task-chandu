export const metadata = {
  title: "Appscrip Product Listing Page",
  description: "Discover our products with filters and categories",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ItemList",
              name: "Product Listing",
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}