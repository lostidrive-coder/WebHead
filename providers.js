/* WEBHEAD provider registry. Add supported, lawful catalogues here in future releases.
   `search`, when supplied, is a URL prefix followed by an encoded issue title. */
window.WEBHEAD_PROVIDERS = [
  {
    id: 'marvel-catalogue',
    name: 'Marvel official catalogue',
    kind: 'metadata',
    description: 'Official Marvel series and issue information. Reading availability varies by title and region.',
    url: 'https://www.marvel.com/comics',
    search: 'https://www.marvel.com/search?query=',
    available: true
  },
  {
    id: 'marvel-comics-app',
    name: 'Marvel Comics app',
    kind: 'reading',
    description: 'Marvel’s current digital comics app. App availability, subscriptions and catalogue access are controlled by Marvel.',
    url: 'https://www.marvelcomicsapp.com/explore',
    search: 'https://www.marvelcomicsapp.com/explore',
    available: true
  },
  {
    id: 'offline',
    name: 'Offline only',
    kind: 'offline',
    description: 'No external provider. Use your imported reading-order data and local tracking only.',
    url: '',
    search: '',
    available: true
  }
];
