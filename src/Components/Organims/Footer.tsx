import OneColumn from "../molecules/Footer/OneColumn";
import TwoColumn from "../molecules/Footer/TwoColumn";
import ThreeColumn from "../molecules/Footer/ThreeColumn";
import FourColumn from "../molecules/Footer/FourColumn";
import Text from "../atoms/Text";

import {
    Facebook,
    Instagram,
    Youtube,
    Twitter,
} from "lucide-react";

function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 mt-10">

            {/* Footer contenido principal */}
            <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

                {/* Columna 1 */}
                <div className="space-y-4">
                    <OneColumn />

                    {/* Redes sociales */}
                    <div className="flex space-x-4 mt-4">
                        {[Facebook, Instagram, Youtube, Twitter].map((Icon, i) => (
                            <Icon
                                key={i}
                                className="w-6 h-6 cursor-pointer transition transform hover:text-white hover:scale-110"
                            />
                        ))}
                    </div>
                </div>

                {/* Columna 2 */}
                <div className="space-y-4">
                    <TwoColumn />
                </div>

                {/* Columna 3 */}
                <div className="space-y-4">
                    <ThreeColumn />
                </div>

                {/* Columna 4 */}
                <div className="space-y-4">
                    <FourColumn />
                </div>
            </div>

            <div className="border-t border-gray-700"></div>

            {/* Pie final */}
            <div className="text-center py-4 text-gray-400">
                <Text text="© 2025 Multishop - Todos los derechos reservados" />
            </div>
        </footer>
    );
}

export default Footer;
