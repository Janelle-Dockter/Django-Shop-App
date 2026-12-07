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
      <div className="footer-company">
        <div className="footer-company-name">ARTichoke Crafts</div>
        <div className="footer-location">Vancouver, Washington USA</div>
        <a className="footer-email" href="mailto:artichokecrafts@yahoo.com">
          artichokecrafts@yahoo.com
        </a>
      </div>

      <div className="footer-copyright">
        © {new Date().getFullYear()} ARTichoke Crafts
      </div>

      <div className="footer-payments" aria-label="Accepted payment methods">
        <FaCcAmex title="American Express" />
        <FaApplePay title="Apple Pay" />
        <FaCcDiscover title="Discover" />
        <FaCcPaypal title="PayPal" />
        <SiShopify title="Shopify" />
      </div>
    </footer>
  );
}