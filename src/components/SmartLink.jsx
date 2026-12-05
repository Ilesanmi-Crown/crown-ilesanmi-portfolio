import { useLocation, useNavigate } from 'react-router-dom';
import { scrollToTarget } from '../motion/SmoothScroll.jsx';
import { useTransitionNavigate } from '../motion/transitions.js';

// One link component for every href in homedata.js:
//   '#work'          -> section on the home page (smooth scroll; works from any page)
//   '/work/lightout' -> another page in the site (with a page transition)
//   'https://…', 'mailto:…', '/files/cv.pdf' -> a normal link
// Always a real <a href>, so middle-click, copy link and no-JS still work.

const isModified = (e) => e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0;

export default function SmartLink({ href = '#', external, children, onClick, ...rest }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const go = useTransitionNavigate();

  const isHash = href.startsWith('#') && href.length > 1;
  const isFile = /\.[a-z0-9]{2,4}$/i.test(href);
  const isRoute = href.startsWith('/') && !isFile && !external;

  if (isHash || isRoute) {
    const target = isHash ? `/${href}` : href;
    const handleClick = (e) => {
      onClick?.(e);
      if (e.defaultPrevented || isModified(e)) return;
      e.preventDefault();
      if (isHash && pathname === '/') {
        scrollToTarget(href);
        navigate({ hash: href }, { replace: true, state: { handled: true } });
      } else if (isRoute && href === pathname) {
        scrollToTarget(0);
        navigate({ pathname: href, hash: '' }, { replace: true, state: { handled: true } });
      } else {
        go(target);
      }
    };
    return (
      <a href={target} onClick={handleClick} {...rest}>
        {children}
      </a>
    );
  }

  const opensNewTab = href.startsWith('http');
  return (
    <a
      href={href}
      onClick={onClick}
      {...(opensNewTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}
