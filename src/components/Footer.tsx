import visa from "../assets/visa.png";
import mastercard from "../assets/Mastercard.png";
import applepay from "../assets/Apple Pay.png";
import gpay from "../assets/Google Pay.png";
import googleplay from "../assets/Google Play.png";
import appstore from "../assets/AppStore.png";
import Facebook from "../assets/Facebook.png";
import YouTube from "../assets/YouTube.png";
import Instagram from "../assets/Instagram.png";
import TikTok from "../assets/TikTok.png";
import "./Footer.css";

type Props = {
  setTab: React.Dispatch<React.SetStateAction<number>>;
  value: number;
};

function Footer({ setTab, value }: Props) {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-left">
          <div className="logo">VivoOlio Market</div>

          <div className="footer-tabs">
            {["OIL", "COSMETICS", "DISHES", "COMPETITION", "NEWS"].map(
              (item, index) => (
                <span
                  key={item}
                  onClick={() => setTab(index)}
                  className={value === index ? "active" : ""}
                >
                  {item}
                </span>
              ),
            )}
          </div>

          <div className="payments">
            <button>
              <img src={visa} />
            </button>
            <button>
              <img src={mastercard} />
            </button>
            <button>
              <img src={applepay} />
            </button>
            <button>
              <img src={gpay} />
            </button>
          </div>

          <div className="stores">
            <button>
              <img src={googleplay} />
            </button>
            <button>
              <img src={appstore} />
            </button>
          </div>
        </div>

        <div className="footer-right">
          <div className="links">
            <div>
              <p>About us</p>
              <p>Contacts</p>
            </div>
            <div>
              <p>News blog</p>
              <p>Term of sale</p>
            </div>
            <div>
              <p>Privacy policy</p>
              <p>Term of use</p>
            </div>
            <div>
              <p>Current policy</p>
            </div>
          </div>

          <div className="footer-bottom">
            <div className="social">
              <p>SOCIAL MEDIAS</p>
              <div className="icons">
                <button>
                  <img src={Facebook} />
                </button>
                <button>
                  <img src={YouTube} />
                </button>
                <button>
                  <img src={Instagram} />
                </button>
                <button>
                  <img src={TikTok} />
                </button>
              </div>
            </div>

            <div className="copyright">
              <p>©VivoOlio 2024</p>
              <p>Усі права захищені</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
