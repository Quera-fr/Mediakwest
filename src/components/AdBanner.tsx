interface AdBannerProps {
  format: 'horizontal';
}

export function AdBanner({ format }: AdBannerProps) {
  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="bg-gray-100 rounded-2xl flex items-center justify-center" style={{ height: '120px' }}>
        <div className="text-center text-gray-400">
          <p className="text-sm">PUBLICITÉ</p>
          <p className="text-xs">Format horizontal 970 x 120</p>
        </div>
      </div>
    </div>
  );
}
