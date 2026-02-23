export default function ContactE() {
  return (
    <div className="w-full min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-lg p-8 rounded-2xl shadow-xl">
        
        <h2 className="text-3xl font-bold text-gray-800 text-center">
          Contáctanos
        </h2>

        <p className="text-gray-600 text-center mt-2 mb-8">
          Estamos aquí para ayudarte. Llena el formulario y te responderemos pronto.
        </p>

        <form className="space-y-5">
          {/* Nombre */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700">
              Nombre completo
            </label>
            <input
              type="text"
              placeholder="Tu nombre"
              className="border border-gray-300 mt-1 px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Correo */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700">
              Correo electrónico
            </label>
            <input
              type="email"
              placeholder="Tu correo"
              className="border border-gray-300 mt-1 px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Mensaje */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700">
              Mensaje
            </label>
            <textarea
              rows="5"
              placeholder="Escribe tu mensaje…"
              className="border border-gray-300 mt-1 px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              required
            ></textarea>
          </div>

          {/* Botón */}
          <button
            type="submit"
            className="w-full py-3 bg-gray-900 text-white rounded-xl text-lg font-medium hover:bg-gray-700 transition"
          >
            Enviar mensaje
          </button>
        </form>
      </div>
    </div>
  );
}
