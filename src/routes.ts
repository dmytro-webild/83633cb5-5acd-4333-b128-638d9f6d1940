export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/system', label: 'Our System', pageFile: 'SystemPage' },
  { path: '/gallery', label: 'Project Gallery', pageFile: 'GalleryPage' },
  { path: '/about', label: 'About Us', pageFile: 'AboutPage' },
  { path: '/contact', label: 'Contact', pageFile: 'ContactPage' },
];
