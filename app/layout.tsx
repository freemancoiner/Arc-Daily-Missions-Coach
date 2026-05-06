import "./globals.css";

export const metadata = {
  title: "Arc Daily Coach",
  description: "Daily missions to reach Arc Architect tier",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}