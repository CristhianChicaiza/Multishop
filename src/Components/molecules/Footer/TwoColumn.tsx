import TwoText from "../../atoms/Two_Title";
import Text from "../../atoms/Text";

function OneColumn() {
    return (
            <div>
                <TwoText text="Colecciones" />
                <ul className="list-disc pl-5 space-y-2">
                
                <li>
                    <a href="#">
                    <Text text="Productos destacados" />
                    </a>
                </li>
                <li>
                    <a href="#">
                    <Text text="Damas" />
                    </a>
                </li>
                <li>
                    <a href="#">
                    <Text text="Cablleros" />
                    </a>
                </li>
                <li>
                    <a href="#">
                    <Text text="Niños" />
                    </a>
                </li>
                <li>
                    <a href="#">
                    <Text text="Niñas" />
                    </a>
                </li>
                <li>
                    <a href="#">
                    <Text text="Descuentos" />
                    </a>
                </li>
</ul>
            </div>
    );
}
export default OneColumn;