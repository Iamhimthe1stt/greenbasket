import "./globals.css";

export const metadata = {
  title: "Green Basket | Fresh & Organic Groceries",
  description:
    "Green Basket supermarket chain - organic and locally sourced goods across 14 UK locations",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen antialiased">{children}</body>
    </html>
  );
}
