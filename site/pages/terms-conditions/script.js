/* Terms & Conditions structured data (the build has no per-page head slot): a WebPage and its breadcrumb. */
(function () {
  var site = location.origin;
  var graph = [
    { '@type': 'WebPage', '@id': site + '/terms-conditions/#page', url: site + '/terms-conditions/', name: 'Terms & Conditions',
      description: 'The terms that govern your access to and use of the Old River website.',
      dateModified: '2026-03-19', inLanguage: 'en-US',
      isPartOf: { '@type': 'WebSite', url: site + '/', name: 'Old River' }, breadcrumb: { '@id': site + '/terms-conditions/#breadcrumb' } },
    { '@type': 'BreadcrumbList', '@id': site + '/terms-conditions/#breadcrumb', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: site + '/' },
      { '@type': 'ListItem', position: 2, name: 'Terms & Conditions', item: site + '/terms-conditions/' } ] }
  ];
  var s = document.createElement('script');
  s.type = 'application/ld+json';
  s.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  document.head.appendChild(s);
})();
