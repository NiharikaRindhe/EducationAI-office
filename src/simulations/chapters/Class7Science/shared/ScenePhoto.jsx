export default function ScenePhoto({ src, x, y, w, h, opacity = 1 }) {
  return (
    <image
      href={src}
      x={x}
      y={y}
      width={w}
      height={h}
      opacity={opacity}
      preserveAspectRatio="xMidYMid meet"
    />
  );
}
