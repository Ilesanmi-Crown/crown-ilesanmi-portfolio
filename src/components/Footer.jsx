import SmartLink from './SmartLink.jsx';
import { site, socials } from '../data/homedata.js';

export default function Footer() {
  return (
    <footer className="footer">
      <span>
        © {site.year} {site.name}
      </span>
      <span className="footer__links">
        {socials.map((s) => (
          <SmartLink key={s.label} href={s.href} className="link-draw">
            {s.label}
          </SmartLink>
        ))}
      </span>
    </footer>
  );
}
