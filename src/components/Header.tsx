import balance from "../assets/balance.png";
import basket from "../assets/basket.png";
import login from "../assets/login.png";
import { useEffect, useState } from "react";
import "./Header.css";

function Header({ children }: any) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <div className="header-inner">
        <div className="header-top">
          <div className="logo">VivoOlio Market</div>

          <div className="tabs">{children}</div>

          <div className="right">
            <button>
              <img src={balance} alt="balance" />
            </button>
            <button>
              <img src={basket} alt="basket" />
            </button>
            <button>
              <img src={login} alt="login" />
            </button>
            <div className="lang">
              ENGLISH
              <svg width="20" height="20" viewBox="0 0 24 24">
                <path
                  d="M6 9l6 6 6-6"
                  stroke="white"
                  strokeWidth="1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>

        <div className="search-wrapper">
          <svg
            className="search-icon"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
          >
            <circle cx="11" cy="11" r="7" stroke="white" strokeWidth="3" />
            <line
              x1="16.65"
              y1="16.65"
              x2="21"
              y2="21"
              stroke="white"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
          <input className="search" placeholder="Search" />
        </div>
      </div>
    </header>
  );
}

export default Header;
