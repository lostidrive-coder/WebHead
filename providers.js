/* WEBHEAD built-in data-only provider destinations.
   Custom providers are imported as JSON manifests; remote JavaScript is never executed. */
window.WEBHEAD_PROVIDERS = [
  {id:'marvel-catalogue',name:'Marvel official catalogue',kind:'metadata',description:'Official Marvel catalogue search. Availability varies by title and region.',url:'https://www.marvel.com/comics',search:'https://www.marvel.com/search?query={query}',available:true},
  {id:'marvel-comics-app',name:'Marvel digital comics',kind:'reading',description:'Official Marvel digital comics destination.',url:'https://www.marvel.com/comics',search:'',available:true},
  {id:'offline',name:'Offline only',kind:'offline',description:'Use imported catalogues, local files and saved progress without an external provider.',url:'',search:'',available:true}
];
