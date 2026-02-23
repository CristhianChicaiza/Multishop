import TwoText from "../../atoms/Two_Title";
import Text from "../../atoms/Text";

function FourColumn() {
    return (
        <div className="space-y-3">
            <TwoText text="Newsletter" />
            <Text text="Suscríbete para recibir ofertas y novedades." />

            <input
                type="email"
                placeholder="Tu correo"
                className="w-full bg-gray-800 border border-gray-700 text-gray-300 px-3 py-2 rounded-lg
                           focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />

            <button
                className="w-full bg-blue-600 text-white rounded-lg py-2 mt-2
                           hover:bg-blue-700 transition"
            >
                Suscribirme
            </button>
        </div>
    );
}

export default FourColumn;
