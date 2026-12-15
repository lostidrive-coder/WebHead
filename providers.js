/* WEBHEAD provider registry. Only add legitimate catalogues and authorised reading services.
   `search` is a URL prefix followed by an encoded series + issue + year query. */
window.WEBHEAD_PROVIDERS = [
  {
    id: 'marvel-catalogue',
    name: 'Marvel official catalogue',
    kind: 'metadata',
    description: 'Official Marvel catalogue search. Issue information and availability vary by title and region.',
    url: 'https://www.marvel.com/comics',
    search: 'https://www.marvel.com/search?query=',
    available: true
  },
  {
    id: 'marvel-comics-app',
    name: 'Marvel Comics app',
    kind: 'reading',
    description: 'Marvel’s digital comics destination. This opens the service; WEBHEAD cannot guarantee a particular issue is available.',
    url: 'https://www.marvelcomicsapp.com/explore',
    search: '',
    available: true
  },
  {
    id: 'offline',
    name: 'Offline only',
    kind: 'offline',
    description: 'No external provider. Use imported reading-order data and local tracking only.',
    url: '',
    search: '',
    available: true
  }
];
