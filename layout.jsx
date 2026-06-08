import './globals.css';

export const metadata = {
  title: 'Carn Global | Mission-Critical Food & Relief Supply',
  description: 'Food, relief items and institutional supply solutions for humanitarian, peacekeeping, government and defence operations.',
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
