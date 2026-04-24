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
        borderRadius: '50%',
        filter: 'drop-shadow(0 0 24px rgba(232,160,32,0.3))',
      }}
    />
  );
}
