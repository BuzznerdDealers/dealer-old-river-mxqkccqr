/* Accessibility statement structured data (the build has no per-page head slot): a WebPage and its breadcrumb. */
(function () {
  var site = location.origin;
  var graph = [
    { '@type': 'WebPage', '@id': site + '/accessibility/#page', url: site + '/accessibility/', name: 'Accessibility',
      description: 'Old River\u2019s accessibility statement and how to report an accessibility issue.',
      inLanguage: 'en-US',
      isPartOf: { '@type': 'WebSite', url: site + '/', name: 'Old River' }, breadcrumb: { '@id': site + '/accessibility/#breadcrumb' } },
    { '@type': 'BreadcrumbList', '@id': site + '/accessibility/#breadcrumb', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: site + '/' },
      { '@type': 'ListItem', position: 2, name: 'Accessibility', item: site + '/accessibility/' } ] }
  ];
  var s = document.createElement('script');
  s.type = 'application/ld+json';
  s.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  document.head.appendChild(s);
})();
