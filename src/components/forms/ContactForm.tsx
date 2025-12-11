"use client";

import { useForm } from "@/hooks/useForm";
import { Button, Input, Card, CardHeader, CardTitle, CardContent } from "@/components/ui";
import { isValidEmail, delay } from "@/lib/utils";

interface ContactFormValues {
  [key: string]: string;
  name: string;
  email: string;
  phone: string;
  message: string;
}

export function ContactForm() {
  const {
    values,
    errors,
    isSubmitting,
    isSubmitted,
    handleChange,
    handleSubmit,
    reset,
  } = useForm<ContactFormValues>({
    initialValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
    validate: (values) => {
      const errors: Record<string, string> = {};

      if (!values.name.trim()) {
        errors.name = "El nombre es requerido";
      }

      if (!values.email.trim()) {
        errors.email = "El email es requerido";
      } else if (!isValidEmail(values.email)) {
        errors.email = "Email inválido";
      }

      if (!values.message.trim()) {
        errors.message = "El mensaje es requerido";
      } else if (values.message.length < 10) {
        errors.message = "El mensaje debe tener al menos 10 caracteres";
      }

      return errors;
    },
    onSubmit: async (values) => {
      // Simula envío a servidor (en futuro será API real)
      console.log("Enviando formulario:", values);
      await delay(1500);
      console.log("Formulario enviado exitosamente");
    },
  });

  if (isSubmitted) {
    return (
      <Card variant="bordered" className="max-w-md mx-auto">
        <CardContent className="text-center py-8">
          <div className="text-green-500 text-5xl mb-4">✓</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            ¡Mensaje enviado!
          </h3>
          <p className="text-gray-600 mb-6">
            Gracias por contactarnos. Te responderemos pronto.
          </p>
          <Button onClick={reset} variant="outline">
            Enviar otro mensaje
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card variant="bordered" className="max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Contáctanos</CardTitle>
        <p className="text-gray-600 mt-1">
          Completa el formulario y te responderemos pronto.
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Nombre"
            name="name"
            type="text"
            placeholder="Tu nombre completo"
            value={values.name}
            onChange={handleChange}
            error={errors.name}
            required
          />

          <Input
            label="Email"
            name="email"
            type="email"
            placeholder="tu@email.com"
            value={values.email}
            onChange={handleChange}
            error={errors.email}
            required
          />

          <Input
            label="Teléfono"
            name="phone"
            type="tel"
            placeholder="+506 8888-8888"
            value={values.phone}
            onChange={handleChange}
            error={errors.phone}
            helperText="Opcional"
          />

          <div className="w-full">
            <label
              htmlFor="message"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Mensaje <span className="text-red-500">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              placeholder="¿En qué podemos ayudarte?"
              value={values.message}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-lg shadow-sm transition-colors
                focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                placeholder:text-gray-400 resize-none
                ${errors.message ? "border-red-500" : "border-gray-300"}`}
            />
            {errors.message && (
              <p className="mt-1 text-sm text-red-600">{errors.message}</p>
            )}
          </div>

          <Button
            type="submit"
            className="w-full"
            isLoading={isSubmitting}
          >
            Enviar mensaje
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
