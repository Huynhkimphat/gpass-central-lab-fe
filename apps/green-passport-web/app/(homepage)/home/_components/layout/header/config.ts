export const navigationItems = [
  {
    key: 'keyFeatures',
    link: '#key-features',
  },
  {
    key: 'aboutUs',
    link: '#about',
  },
  {
    key: 'benefits',
    link: '#benefit',
  },
  {
    key: 'howGpassWorks',
    link: '#how-gpass-works',
  },
  {
    key: 'socialMedia',
    link: '#social-media',
  },
];

export const HOME_PATH = '/home';

export const localeItems = [
  {
    key: 'en',
    iconSrc: '/flag-en.png',
  },
  {
    key: 'th',
    iconSrc: '/flag-th.png',
  },
];

export const MIN_TOP_PX = 20;

export const isHomePath = (pathname: string) =>
  pathname === '/' || pathname === HOME_PATH;

export const getNavigationHref = (pathname: string, hash: string) =>
  isHomePath(pathname) ? hash : `${HOME_PATH}${hash}`;
