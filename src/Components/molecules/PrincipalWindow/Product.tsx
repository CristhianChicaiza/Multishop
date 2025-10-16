import Text from '../../atoms/FooterText';

interface FeatureProps {
  textA: string;
  textB: string;
  alt: string;
  src: string;
}

const ProductCategories: React.FC<FeatureProps> = ({ textA, textB, alt, src }) => {
  return (
    <div className="aspect-square bg-white rounded-lg shadow-md overflow-hidden flex flex-col items-center justify-center text-center p-4
    transition-all duration-300 ease-in-out transform
            hover:shadow-md hover:shadow-amber-400/70 
            hover:scale-105 
            hover:-translate-y-1">
      <a href="#" className="block w-full h-full">
        <div className="flex flex-col items-center justify-between h-full">
          <div className="w-full h-2/3 flex justify-center items-center">
            <img
              src={src}
              alt={alt}
              className="object-contain h-full w-full rounded"
            />
          </div>
          <div className="w-full h-1/3 text-center flex flex-col justify-center">
            <Text text={textA} variant="title" />
            <Text text={textB} variant="subtitle" />
          </div>
        </div>
      </a>
    </div>
  );
};

export default ProductCategories;

