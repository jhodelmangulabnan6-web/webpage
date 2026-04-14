export default function Footer() {
  return (
    <footer className="footer">
      <div
        className="footer-bg"
        style={{ backgroundImage: "url('https://static.codia.ai/api/image-service/proxy/files/llmcode/e6df89/914d86.png')" }}
      >
        <div className="footer-inner">
          <div className="footer-col">
            <p className="footer-label">Contact:</p>
            <p className="footer-item">09980344939</p>
            <p className="footer-item">animixhub@gmail.com</p>
            <div className="footer-socials">
              <img
                src="https://cdn.codia.ai/figma/Y9n1wTwthhYS8xSiaLhRGS/img-8a06e6dc1e08b547.png"
                alt="Twitter"
                className="social-icon"
              />
              <img
                src="https://cdn.codia.ai/figma/Y9n1wTwthhYS8xSiaLhRGS/img-a791de3b328f2527.png"
                alt="Facebook"
                className="social-icon"
              />
            </div>
          </div>
          <div className="footer-col">
            <p className="footer-label">About Us</p>
            <p className="footer-item">Products</p>
            <p className="footer-item">Customer Support</p>
            <p className="footer-item">FAQ</p>
          </div>
          <div className="footer-col">
            <p className="footer-label">Testimonies</p>
            <p className="footer-item">Return Policy</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="footer-copy">Built for the fans. &copy; 2026 Animix Hub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
