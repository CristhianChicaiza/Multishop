import Text from '../../atoms/Twotext';

interface CharacteristicProps {
  text: string;
  alt: string;
  src: string;
}

const Characteristic: React.FC<CharacteristicProps> = ({ text, alt, src }) => {
  return (
    <div className="inline-flex px-4 py-4 items-center gap-6 bg-white rounded shadow">
      <img className="w-[50px] h-[50px] object-contain" alt={alt} src={src} />
      <div className="flex flex-col justify-center">
        <Text text={text} />
      </div>
    </div>
  );
};

export default Characteristic;