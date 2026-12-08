import { PROJECTS_DETAIL_DATA } from '@/data/projectsData';
import { blogs } from '@/data/blogsData';

const BASE_URL = 'https://mtjfoundation.org';

export default function sitemap() {
  const now = new Date();

  const staticPaths = [
    { path: '/', priority: 1.0, changeFrequency: 'daily' },
    { path: '/about', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/projects', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/donate', priority: 0.95, changeFrequency: 'weekly' },
    { path: '/ways-to-donate', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/zakat-calculator', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/appeals', priority: 0.85, changeFrequency: 'daily' },
    { path: '/blogs', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/events', priority: 0.7, changeFrequency: 'weekly' },
    { path: '/media', priority: 0.7, changeFrequency: 'weekly' },
    { path: '/media/coverage', priority: 0.7, changeFrequency: 'weekly' },
    { path: '/media/news', priority: 0.7, changeFrequency: 'weekly' },
    { path: '/videos', priority: 0.7, changeFrequency: 'weekly' },
    { path: '/impacts', priority: 0.75, changeFrequency: 'monthly' },
    { path: '/downloads', priority: 0.65, changeFrequency: 'monthly' },
    { path: '/publications', priority: 0.65, changeFrequency: 'monthly' },
    { path: '/careers', priority: 0.75, changeFrequency: 'weekly' },
    { path: '/contact', priority: 0.75, changeFrequency: 'monthly' },
    { path: '/getInvolved', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/donorResources', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/volunteerRegistration', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/diagnostic-center', priority: 0.75, changeFrequency: 'monthly' },
    { path: '/regional-offices', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/apna-ghar', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/winter-packages', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/fundraising', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/membership-campaign', priority: 0.85, changeFrequency: 'weekly' },
    { path: '/laylat-ul-qadar', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/gaza', priority: 0.85, changeFrequency: 'weekly' },
    { path: '/qurbani2026', priority: 0.85, changeFrequency: 'weekly' },
    { path: '/10-days-of-barakah', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/fitrana', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/campaign-pledges', priority: 0.65, changeFrequency: 'monthly' },
    { path: '/event-pledges', priority: 0.65, changeFrequency: 'monthly' },
    { path: '/globe', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/privacy-policy', priority: 0.5, changeFrequency: 'yearly' },
    { path: '/complaint-portal', priority: 0.5, changeFrequency: 'yearly' },
  ];

  const staticEntries = staticPaths.map((item) => ({
    url: `${BASE_URL}${item.path}`,
    lastModified: now,
    changeFrequency: item.changeFrequency,
    priority: item.priority,
  }));

  const projectEntries = Object.keys(PROJECTS_DETAIL_DATA || {}).map((id) => ({
    url: `${BASE_URL}/projects/${id}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const blogEntries = (blogs || [])
    .filter((b) => b && b.id != null)
    .map((b) => ({
      url: `${BASE_URL}/blogs/${b.id}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    }));

  return [...staticEntries, ...projectEntries, ...blogEntries];
}
