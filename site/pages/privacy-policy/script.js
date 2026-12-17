/* Privacy Policy structured data (the build has no per-page head slot): a WebPage for this policy and its
   breadcrumb. Only facts printed on the page are stated. */
(function () {
  var site = location.origin;
  var graph = [
    { '@type': 'WebPage', '@id': site + '/privacy-policy/#page', url: site + '/privacy-policy/', name: 'Privacy Policy',
      description: 'How Old River collects, uses and shares personal information, and the privacy choices and rights available to visitors.',
      dateModified: '2026-03-19', inLanguage: 'en-US',
      isPartOf: { '@type': 'WebSite', url: site + '/', name: 'Old River' }, breadcrumb: { '@id': site + '/privacy-policy/#breadcrumb' } },
    { '@type': 'BreadcrumbList', '@id': site + '/privacy-policy/#breadcrumb', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: site + '/' },
      { '@type': 'ListItem', position: 2, name: 'Privacy Policy', item: site + '/privacy-policy/' } ] }
  ];
  var s = document.createElement('script');
  s.type = 'application/ld+json';
  s.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  document.head.appendChild(s);
})();
