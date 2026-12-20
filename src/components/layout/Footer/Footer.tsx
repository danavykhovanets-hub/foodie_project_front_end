import Logo from "@/components/common/Logo/Logo";

import css from "./Footer.module.css";

const socialLinks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/goITclub/",
    icon: "icon-facebook",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/goitclub/",
    icon: "icon-instagram",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/c/GoIT",
    icon: "icon-youtube",
  },
];

function NetworkLinks() {
  return (
    <ul className={css.networkList}>
      {socialLinks.map(({ name, href, icon }) => (
        <li key={name}>
          <a
            href={href}
            className={css.networkLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={name}
          >
            <svg className={css.networkIcon} aria-hidden="true">
              <use href={`/assets/sprite.svg#${icon}`} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}

function Copyright() {
  return <p className={css.copyright}>@2024, Foodies. All rights reserved</p>;
}

export default function Footer() {
  return (
    <footer className={css.footer}>
      <div className="container">
        <div className={css.top}>
          <Logo />
          <NetworkLinks />
        </div>
      </div>
      <div className={css.bottom}>
        <div className="container">
          <Copyright />
        </div>
      </div>
    </footer>
  );
}
