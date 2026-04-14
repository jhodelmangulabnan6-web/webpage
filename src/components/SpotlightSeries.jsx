const spotlightItems = [
  {
    id: 1,
    title: "One Piece: The jouney of Pirate King",
    description: "The Journey of the Pirate King\" Embark on a legendary voyage across the Grand Line as Monkey D. Luffy gathers a fearless crew to find the ultimate treasure and claim his throne.",
    image: "https://cdn.codia.ai/figma/Y9n1wTwthhYS8xSiaLhRGS/img-d1181228675e6c8b.png",
  },
  {
    id: 2,
    title: "Black Clover: Beyond the Grimoire",
    description: "In a world where magic is everything, Asta was born with none. Follow his journey as he wields the power of Anti-Magic to defy fate and become the Wizard King.",
    image: "https://cdn.codia.ai/figma/Y9n1wTwthhYS8xSiaLhRGS/img-6ab7172a63ef88b8.png",
  },
  {
    id: 3,
    title: "Solo Leveling: Rise to the Top",
    description: "Rise to the Top\" — Witness the breathtaking evolution of Sung Jin-woo, an E-Rank hunter who defies the odds to gain unparalleled strength within the world's most dangerous dungeons.",
    image: "https://cdn.codia.ai/figma/Y9n1wTwthhYS8xSiaLhRGS/img-57e943d467240e18.png",
  },
];

export default function SpotlightSeries() {
  return (
    <section className="spotlight">
      <h2 className="section-heading">Spotlight  Anime Series</h2>
      <div className="spotlight-grid">
        {spotlightItems.map((item) => (
          <div key={item.id} className="spotlight-card">
            <div className="spotlight-card-header">
              <img src={item.image} alt={item.title} className="spotlight-thumb" />
              <h3 className="spotlight-card-title">{item.title}</h3>
            </div>
            <p className="spotlight-card-desc">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
