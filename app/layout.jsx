import "./globals.css";

export const metadata = {
  title: "Raghav Chugh | Software Engineer",
  description: "Software Engineer building AI-powered applications. B.Tech AI student with experience in full-stack development and machine learning.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
