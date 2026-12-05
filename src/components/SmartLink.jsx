import { Link } from 'react-router-dom';

// One link component for every href in homedata.js:
//   '#work'          -> section on the home page (works from any page)
//   '/work/lightout' -> another page in the site
//   'https://…', 'mailto:…', '/files/cv.pdf' -> a normal link
export default function SmartLink({ href = '#', external, children, ...rest }) {
  if (href.startsWith('#') && href.length > 1) {
    return (
      <Link to={{ pathname: '/', hash: href }} {...rest}>
        {children}
      </Link>
    );
  }

  const isFile = /\.[a-z0-9]{2,4}$/i.test(href);
  if (href.startsWith('/') && !isFile && !external) {
    return (
      <Link to={href} {...rest}>
        {children}
      </Link>
    );
  }

  const opensNewTab = href.startsWith('http');
  return (
    <a
      href={href}
      {...(opensNewTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}
