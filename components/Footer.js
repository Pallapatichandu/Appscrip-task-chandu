import { FaInstagram, FaLinkedin } from "react-icons/fa";
import { SiGooglepay, SiPaypal } from "react-icons/si";
import { FaCcVisa, FaCcMastercard, FaCcAmex } from "react-icons/fa";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="subscribe">
          <h3>BE THE FIRST TO KNOW</h3>
          <p>Sign up for updates from mettā muse.</p>

          <div className="subscribe-box">
            <input type="email" placeholder="Enter your e-mail..." />
            <button>SUBSCRIBE</button>
          </div>
        </div>

        <div className="contact">
          <h3>CONTACT US</h3>
          <p>+44 221 133 5360</p>
          <p>customercare@mettamuse.com</p>

          <h4 style={{ marginTop: "15px" }}>CURRENCY</h4>
          <p>INDIA</p>
        </div>
      </div>

      <hr />
      <div className="footer-bottom">

        <div>
          <h3>mettā muse</h3>
          <p>About Us</p>
          <p>Stories</p>
          <p>Artisans</p>
          <p>Boutiques</p>
        </div>

        <div>
          <h3>QUICK LINKS</h3>
          <p>Orders & Shipping</p>
          <p>Join/Login</p>
          <p>Payment & Pricing</p>
          <p>Return & Refunds</p>
        </div>

        <div>
          <h3>FOLLOW US</h3>

          <div className="social-icons">
            <FaInstagram />
            <FaLinkedin />
          </div>

          <h4 style={{ marginTop: "20px" }}>mettā muse ACCEPTS</h4>

          <div className="payments">
            <SiGooglepay />
            <FaCcMastercard />
            <FaCcVisa />
            <FaCcAmex />
            <SiPaypal />
          </div>
        </div>

      </div>

      <p className="copyright">
        Copyright © 2026 mettamuse. All rights reserved.
      </p>

    </footer>
  );
}