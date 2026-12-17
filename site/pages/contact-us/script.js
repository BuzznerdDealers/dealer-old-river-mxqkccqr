/* Contact Us structured data (the build has no per-page head slot): the Old River organization and the
   contact page. Only facts already published on the site are stated; no department numbers are added. */
(function () {
  var site = location.origin;
  var graph = [
    { '@type': 'AutoDealer', '@id': site + '/#organization', name: 'Old River', alternateName: 'OLD RIVER COMPANIES', url: site + '/',
      areaServed: [{ '@type': 'State', name: 'Mississippi' }, { '@type': 'State', name: 'Louisiana' }],
      description: 'Old River has 6 locations in Mississippi and Louisiana to service your trucking needs.' },
    { '@type': 'ContactPage', '@id': site + '/contact-us/#page', url: site + '/contact-us/', name: 'Contact Us',
      about: { '@id': site + '/#organization' }, isPartOf: { '@type': 'WebSite', url: site + '/', name: 'Old River' } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: site + '/' },
      { '@type': 'ListItem', position: 2, name: 'Contact Us', item: site + '/contact-us/' } ] }
  ];
  var s = document.createElement('script');
  s.type = 'application/ld+json';
  s.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  document.head.appendChild(s);
})();
