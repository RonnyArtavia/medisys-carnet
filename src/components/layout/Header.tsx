import Link from "next/link";

export function Header() {
  return (
    <header className="bg-white shadow-sm border-b">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="text-xl font-bold text-blue-600">
            MiDemo
          </Link>
          <div className="flex gap-6">
            <Link
              href="/"
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              Inicio
            </Link>
            <Link
              href="/contacto"
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              Contacto
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
