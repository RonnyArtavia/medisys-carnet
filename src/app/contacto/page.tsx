import { ContactForm } from "@/components/forms/ContactForm";

export const metadata = {
  title: "Contacto - MiDemo",
  description: "Formulario de contacto",
};

export default function ContactoPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-900">Contacto</h1>
        <p className="mt-2 text-gray-600">
          Ejemplo de formulario con validación
        </p>
      </div>
      <ContactForm />
    </div>
  );
}
