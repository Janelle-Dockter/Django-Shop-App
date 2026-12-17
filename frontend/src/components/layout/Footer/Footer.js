import {
  FaCcAmex,
  FaCcDiscover,
  FaCcPaypal,
  FaApplePay,
} from "react-icons/fa";
import { SiShopify } from "react-icons/si";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-left">
        <div className="footer-company-name">ARTichoke Crafts</div>
        <div className="footer-location">Vancouver, Washington USA</div>
        <a className="footer-email" href="mailto:artichokecrafts@yahoo.com">
          artichokecrafts@yahoo.com
        </a>
      </div>

      <div className="footer-center">
        <div className="footer-links-title">Quick Links</div>
        <div className="footer-link-left">
          <a href="/about">About</a>
          <a href="/faq">FAQ</a>
          <a href="/contact">Contact Us</a>
        </div>
        <div className="footer-link-right">
          <a href="/listings">Shop All Products</a>
          <a href="/reviews/create">Write a Review</a>
        </div>
      </div>

      <div className="footer-right" aria-label="Accepted payment methods">
        <div className="footer-copyright">
          © {new Date().getFullYear()} ARTichoke Crafts
        </div>
        <div className="footer-payments">
          <FaCcAmex title="American Express" />
          <FaApplePay title="Apple Pay" />
          <FaCcDiscover title="Discover" />
          <FaCcPaypal title="PayPal" />
          <SiShopify title="Shopify" />
        </div>
      </div>
    </footer>
  );
}