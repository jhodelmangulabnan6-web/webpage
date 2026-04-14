const topSeries = [
  {
    id: 1,
    title: "One Piece",
    description: "The legendary, globe-spanning saga of pirates, power, and dreams. A masterclass in world-building and narrative depth.",
    cardBg: "https://cdn.codia.ai/figma/Y9n1wTwthhYS8xSiaLhRGS/img-548230b238c8085a.png",
    charImg: "https://cdn.codia.ai/figma/Y9n1wTwthhYS8xSiaLhRGS/img-13a472077450a950.png",
  },
  {
    id: 2,
    title: "Jujutsu Kaisen",
    description: "Gojo Satoru, the world's strongest sorcerer, maintains the balance of power while mentoring a new generation to face ancient, deadly curses.",
    cardBg: "https://cdn.codia.ai/figma/Y9n1wTwthhYS8xSiaLhRGS/img-4cf49235409c615a.png",
    charImg: "https://cdn.codia.ai/figma/Y9n1wTwthhYS8xSiaLhRGS/img-c3ab855192aaab67.png",
  },
  {
    id: 3,
    title: "Solo Leveling",
    description: "The thrilling story of a hunter, once the weakest, who gains an unparalleled ability to grow and defeat powerful dungeon lords.",
    cardBg: "https://cdn.codia.ai/figma/Y9n1wTwthhYS8xSiaLhRGS/img-fb9184549bdf6e5d.png",
    charImg: "https://cdn.codia.ai/figma/Y9n1wTwthhYS8xSiaLhRGS/img-c28b658a1bb36955.png",
  },
  {
    id: 4,
    title: "Baki Hanma",
    description: "A brutal and high-octane journey of a young fighter training to surpass his father, the \"Ogre,\" the strongest creature on Earth.",
    cardBg: "https://cdn.codia.ai/figma/Y9n1wTwthhYS8xSiaLhRGS/img-0eabe409ebcd0ba5.png",
    charImg: "https://cdn.codia.ai/figma/Y9n1wTwthhYS8xSiaLhRGS/img-73741f2d48e9e0c2.png",
  },
];

export default function TopSeries() {
  return (
    <section className="top-series">
      <h2 className="section-heading">Top  Anime Series</h2>
      <div className="top-series-grid">
        {topSeries.map((item) => (
          <div key={item.id} className="top-card">
            <div className="top-card-image-wrap">
              <img src={item.cardBg} alt={item.title} className="top-card-bg" />
              <img src={item.charImg} alt={item.title + " character"} className="top-card-char" />
            </div>
            <h3 className="top-card-title">{item.title}</h3>
            <p className="top-card-desc">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
