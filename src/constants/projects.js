import ecommerceImage from '@/assets/images/projects/ecommerce.jpg';
import lmsImage from '@/assets/images/projects/lms.jpg';
import restaurantImage from '@/assets/images/projects/restaurant.jpg';
import dashboardImage from '@/assets/images/projects/dashboard.jpg';
import blogImage from '@/assets/images/projects/blog.jpg';
import portfolioImage from '@/assets/images/projects/portfolio.jpg';

const makeProjectFallback = (label) =>
  `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0f172a" />
          <stop offset="100%" stop-color="#1e293b" />
        </linearGradient>
        <linearGradient id="shine" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#67e8f9" stop-opacity="0.18" />
          <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.05" />
        </linearGradient>
      </defs>
      <rect width="1200" height="630" fill="url(#bg)" />
      <rect x="64" y="64" width="1072" height="502" rx="34" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)" />
      <rect x="124" y="122" width="420" height="18" rx="9" fill="rgba(255,255,255,0.32)" />
      <rect x="124" y="160" width="280" height="14" rx="7" fill="rgba(255,255,255,0.16)" />
      <rect x="124" y="230" width="540" height="18" rx="9" fill="rgba(255,255,255,0.12)" />
      <rect x="124" y="270" width="470" height="18" rx="9" fill="rgba(255,255,255,0.12)" />
      <rect x="124" y="310" width="390" height="18" rx="9" fill="rgba(255,255,255,0.12)" />
      <rect x="760" y="168" width="272" height="164" rx="26" fill="url(#shine)" stroke="rgba(255,255,255,0.10)" />
      <rect x="800" y="208" width="192" height="18" rx="9" fill="rgba(255,255,255,0.28)" />
      <rect x="800" y="246" width="144" height="14" rx="7" fill="rgba(255,255,255,0.14)" />
      <rect x="124" y="430" width="180" height="48" rx="24" fill="#22d3ee" fill-opacity="0.18" />
      <text x="124" y="520" fill="rgba(255,255,255,0.45)" font-family="Arial, sans-serif" font-size="26" letter-spacing="2">${label}</text>
    </svg>
  `)}`;

export const projects = [
  {
    slug: 'e-commerce-web-application',
    title: 'E-commerce Web Application',
    description: 'A responsive online shopping interface with product listing, category filtering, cart preview, and checkout layout.',
    techStack: ['React', 'Tailwind CSS', 'JavaScript', 'Context API'],
    demoImage: ecommerceImage,
    fallbackImage: makeProjectFallback('E-commerce Preview'),
    liveLink: 'https://example.com/ecommerce',
    githubLink: 'https://github.com/',
    features: ['Product listing', 'Cart system', 'Filter UI', 'Responsive checkout page', 'Reusable components'],
    category: 'E-commerce',
  },
  {
    slug: 'learning-management-system',
    title: 'Learning Management System',
    description: 'A student-focused learning dashboard with course cards, progress overview, lesson layout, and clean navigation.',
    techStack: ['React', 'Tailwind CSS', 'Firebase', 'Framer Motion'],
    demoImage: lmsImage,
    fallbackImage: makeProjectFallback('LMS Preview'),
    liveLink: 'https://example.com/lms',
    githubLink: 'https://github.com/',
    features: ['Course dashboard', 'Progress tracking UI', 'Authentication layout', 'Responsive design'],
    category: 'Education',
  },
  {
    slug: 'restaurant-landing-website',
    title: 'Restaurant Website',
    description: 'A modern restaurant website with menu showcase, booking section, gallery layout, and responsive design.',
    techStack: ['React', 'Tailwind CSS', 'Framer Motion'],
    demoImage: restaurantImage,
    fallbackImage: makeProjectFallback('Restaurant Preview'),
    liveLink: 'https://example.com/restaurant',
    githubLink: 'https://github.com/',
    features: ['Menu section', 'Booking form UI', 'Image gallery', 'Animated sections'],
    category: 'Hospitality',
  },
  {
    slug: 'travel-booking-website',
    title: 'Travel Booking Website',
    description: 'A travel landing page with destination cards, package details, search section, and attractive visual layout.',
    techStack: ['React', 'Tailwind CSS', 'JavaScript'],
    demoImage: restaurantImage,
    fallbackImage: makeProjectFallback('Travel Preview'),
    liveLink: 'https://example.com/travel',
    githubLink: 'https://github.com/',
    features: ['Destination cards', 'Package section', 'Search UI', 'Responsive layout'],
    category: 'Travel',
  },
  {
    slug: 'admin-dashboard-ui',
    title: 'Admin Dashboard UI',
    description: 'A clean dashboard interface with statistics cards, chart sections, data table layout, and sidebar navigation.',
    techStack: ['React', 'Tailwind CSS', 'Recharts'],
    demoImage: dashboardImage,
    fallbackImage: makeProjectFallback('Dashboard Preview'),
    liveLink: 'https://example.com/dashboard',
    githubLink: 'https://github.com/',
    features: ['Dashboard cards', 'Chart components', 'Data table UI', 'Responsive sidebar'],
    category: 'Dashboard',
  },
  {
    slug: 'personal-blog-platform',
    title: 'Personal Blog Platform',
    description: 'A blog interface with featured articles, category filtering, post cards, and comfortable reading layout.',
    techStack: ['React', 'Tailwind CSS', 'JavaScript'],
    demoImage: blogImage,
    fallbackImage: makeProjectFallback('Blog Preview'),
    liveLink: 'https://example.com/blog',
    githubLink: 'https://github.com/',
    features: ['Blog cards', 'Category filter', 'Featured post layout', 'Clean reading page'],
    category: 'Content',
  },
  {
    slug: 'student-management-system',
    title: 'Student Management System',
    description: 'A student management dashboard concept with student profiles, attendance overview, course data, and result summary.',
    techStack: ['React', 'Tailwind CSS', 'JavaScript'],
    demoImage: lmsImage,
    fallbackImage: makeProjectFallback('Student Management Preview'),
    liveLink: 'https://example.com/student-system',
    githubLink: 'https://github.com/',
    features: ['Student table', 'Profile cards', 'Attendance UI', 'Result overview'],
    category: 'Education',
  },
  {
    slug: 'portfolio-website-template',
    title: 'Portfolio Website Template',
    description: 'A reusable portfolio interface with animated sections, project showcase, responsive layout, and contact form.',
    techStack: ['React', 'Tailwind CSS', 'Framer Motion'],
    demoImage: portfolioImage,
    fallbackImage: makeProjectFallback('Portfolio Preview'),
    liveLink: 'https://example.com/portfolio-template',
    githubLink: 'https://github.com/',
    features: ['Animated hero', 'Project showcase', 'Contact form', 'Reusable components'],
    category: 'Template',
  },
];