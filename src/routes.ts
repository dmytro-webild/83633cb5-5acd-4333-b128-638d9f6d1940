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
  { path: 'https://clienthub.getjobber.com/hubs/27a23891-31f0-4b91-b63c-a7424db6d937/public/requests/4908614/new', label: 'Contact', pageFile: 'ContactPage' },
];
