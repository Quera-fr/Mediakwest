import monogramme from 'figma:asset/3dc0b23623b382df60e47805f09f9a454a9e3c22.png';

export function PremiumBadge() {
  return (
    <div className="absolute top-3 right-3 z-10">
      <div className="bg-black/90 backdrop-blur-sm rounded-full p-2 shadow-lg">
        <img src={monogramme} alt="Contenu Premium" className="w-8 h-8" />
      </div>
    </div>
  );
}
