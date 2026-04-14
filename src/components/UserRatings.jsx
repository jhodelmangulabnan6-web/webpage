const ratings = [
  {
    id: 1,
    name: "Fan",
    avatar: "https://cdn.codia.ai/figma/Y9n1wTwthhYS8xSiaLhRGS/img-0cb9c03ae81d0069.png",
    stars: [
      "https://cdn.codia.ai/figma/Y9n1wTwthhYS8xSiaLhRGS/img-e9bf204c40fe291d.png",
      "https://cdn.codia.ai/figma/Y9n1wTwthhYS8xSiaLhRGS/img-e86408071be01f65.png",
      "https://cdn.codia.ai/figma/Y9n1wTwthhYS8xSiaLhRGS/img-3454c9c061475a10.png",
      "https://cdn.codia.ai/figma/Y9n1wTwthhYS8xSiaLhRGS/img-6c78800cf4c60c00.png",
      "https://cdn.codia.ai/figma/Y9n1wTwthhYS8xSiaLhRGS/img-4daa98cf0dea60ca.png",
    ],
    review: "I've been on Animix Hub since day one, and it's the best resource. My childhood favorites are all here.",
  },
  {
    id: 2,
    name: "Gojo Satoru",
    avatar: "https://cdn.codia.ai/figma/Y9n1wTwthhYS8xSiaLhRGS/img-e552496b36b73a10.png",
    stars: [
      "https://cdn.codia.ai/figma/Y9n1wTwthhYS8xSiaLhRGS/img-3f10bfce89059886.png",
      "https://cdn.codia.ai/figma/Y9n1wTwthhYS8xSiaLhRGS/img-e8853f8c14b65009.png",
      "https://cdn.codia.ai/figma/Y9n1wTwthhYS8xSiaLhRGS/img-76db923debccb077.png",
      "https://cdn.codia.ai/figma/Y9n1wTwthhYS8xSiaLhRGS/img-377f2637646e9114.png",
      "https://cdn.codia.ai/figma/Y9n1wTwthhYS8xSiaLhRGS/img-a51eee96fb5935ef.png",
    ],
    review: "Finally a hub that gets it right. Found Solo Leveling here, and I'm hooked.",
  },
  {
    id: 3,
    name: "Fan",
    avatar: "https://cdn.codia.ai/figma/Y9n1wTwthhYS8xSiaLhRGS/img-fdac130313f2bcc6.png",
    stars: [
      "https://cdn.codia.ai/figma/Y9n1wTwthhYS8xSiaLhRGS/img-b37b69037599fdd8.png",
      "https://cdn.codia.ai/figma/Y9n1wTwthhYS8xSiaLhRGS/img-a948779039ec0038.png",
      "https://cdn.codia.ai/figma/Y9n1wTwthhYS8xSiaLhRGS/img-602a2e99cf865773.png",
      "https://cdn.codia.ai/figma/Y9n1wTwthhYS8xSiaLhRGS/img-b60ba5c52ccda3f4.png",
      "https://cdn.codia.ai/figma/Y9n1wTwthhYS8xSiaLhRGS/img-b41b05fea43b6085.png",
    ],
    review: "Jujutsu Kaisen details are perfect. Can't recommend this hub enough.",
  },
];

export default function UserRatings() {
  return (
    <section className="ratings">
      <h2 className="ratings-heading">User Ratings</h2>
      <div className="ratings-grid">
        {ratings.map((r) => (
          <div key={r.id} className="rating-card">
            <div className="rating-card-top">
              <img src={r.avatar} alt={r.name} className="rating-avatar" />
              <div className="rating-info">
                <div className="rating-stars">
                  {r.stars.map((star, i) => (
                    <img key={i} src={star} alt="star" className="rating-star" />
                  ))}
                </div>
                <span className="rating-name">{r.name}</span>
              </div>
            </div>
            <p className="rating-review">{r.review}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
