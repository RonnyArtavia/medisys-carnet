export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 border-t mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <p className="text-center text-gray-600 text-sm">
          © {currentYear} MiDemo. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
