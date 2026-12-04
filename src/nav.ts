/** The order of the documentation. Each slug is a file in src/content/docs. */
export const NAV: { label: string; items: { slug: string; label: string }[] }[] = [
  {
    label: 'Get started',
    items: [
      { slug: '', label: 'Introduction' },
      { slug: 'installation', label: 'Installation' },
      { slug: 'quick-start', label: 'Quick start' },
      { slug: 'how-it-works', label: 'How it works' },
    ],
  },
  {
    label: 'Use it',
    items: [
      { slug: 'requesting', label: 'Find and request' },
      { slug: 'library', label: 'Library and titles' },
      { slug: 'activity', label: 'Activity and calendar' },
      { slug: 'account', label: 'Your own settings' },
    ],
  },
  {
    label: 'Set it up',
    items: [
      { slug: 'libraries', label: 'Libraries' },
      { slug: 'just-in-time', label: 'Just-in-time' },
      { slug: 'quality', label: 'Quality and releases' },
      { slug: 'indexers', label: 'Indexers' },
      { slug: 'usenet', label: 'Usenet' },
      { slug: 'torrents', label: 'Torrents' },
      { slug: 'media-servers', label: 'Plex and Jellyfin' },
      { slug: 'import', label: 'Bring in what you have' },
      { slug: 'users', label: 'Users and sign-in' },
      { slug: 'notifications', label: 'Notifications' },
      { slug: 'subtitles', label: 'Subtitles' },
      { slug: 'anime', label: 'Anime' },
      { slug: 'music', label: 'Music' },
      { slug: 'storage', label: 'Storage and backups' },
    ],
  },
  {
    label: 'Reference',
    items: [
      { slug: 'configuration', label: 'Start-up and config file' },
      { slug: 'environment', label: 'Environment variables' },
      { slug: 'files', label: 'Folders and file names' },
      { slug: 'api', label: 'API' },
      { slug: 'troubleshooting', label: 'Troubleshooting' },
    ],
  },
]

export const FLAT = NAV.flatMap((group) => group.items.map((item) => ({ ...item, group: group.label })))
export const href = (slug: string) => (slug ? `/docs/${slug}/` : '/docs/')
export const GITHUB = 'https://github.com/AlphaReign/AlphaReign'
/** Opens the feedback form of the server repository. */
export const FEEDBACK = `${GITHUB}/issues/new?template=feedback.yml`
