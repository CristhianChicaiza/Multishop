import TwoText from "../../atoms/Two_Title";
import Text from "../../atoms/Text";

function OneColumn() {
    return (
            <div>
                <TwoText text="Colecciones" />
                <ul className="list-disc pl-5 space-y-2">
                
                <li>
                    <a href="/gentlemen">
                    <Text text="Gentlemen" />
                    </a>
                </li>
                <li>
                    <a href="/womam">
                    <Text text="Womam" />
                    </a>
                </li>
                <li>
                    <a href="/boys">
                    <Text text="Boys" />
                    </a>
                </li>
                <li>
                    <a href="/girls">
                    <Text text="Girls" />
                    </a>
                </li>
                <li>
                    <a href="/discounts">
                    <Text text="Discount" />
                    </a>
                </li>
</ul>
            </div>
    );
}
export default OneColumn;