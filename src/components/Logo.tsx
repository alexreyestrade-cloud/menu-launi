// eslint-disable-next-line @next/next/no-img-element
export default function Logo({ size = 56 }: { size?: number }) {
  return (
    <img
      src="/logo.png"
      alt="La UNI Restaurante"
      width={size}
      height={size}
      style={{
        objectFit: 'cover',
        mixBlendMode: 'screen',
        borderRadius: '1.5rem',
        filter: 'drop-shadow(0 4px 20px rgba(232,160,32,0.25))',
      }}
    />
  );
}
