import Star from "./Stars/Star";

export default function HeroStars() {
  const stars = [
    { color: "#FFD93D", points: 5 },
    { color: "#FF7A5A", points: 6 },
    { color: "#A1E3F9", points: 7 },
    { color: "#9D7DFB", points: 8 },
    { color: "#FFB4E6", points: 5 },
    { color: "#5CE1E6", points: 6 },
    { color: "#FFEAB6", points: 4 },
    { color: "#F5A9B8", points: 9 },
    { color: "#FFF8C1", points: 5 },
    { color: "#C7FFED", points: 7 },
  ];

  return (
    <>
      {stars.map((s, i) => (
        <Star
          key={i}
          points={s.points}
          color={s.color}
          size={0.9 + Math.random() * 0.6}
          position={[
            (Math.random() - 0.5) * 8,
            (Math.random() - 0.5) * 3,
            (Math.random() - 0.5) * 6,
          ]}
        />
      ))}
    </>
  );
}
