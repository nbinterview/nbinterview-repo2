import './globals.css';
import Navbar from './components/Navbar';

export const metadata = {
  title: 'Expense Manager',
  description: 'Track and analyze the expenses',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800 min-h-screen">
        <Navbar />
        <main className="max-w-5xl mx-auto p-6 md:p-10">{children}</main>
      </body>
    </html>
  );
}
