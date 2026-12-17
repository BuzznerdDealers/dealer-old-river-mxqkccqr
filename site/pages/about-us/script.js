/* About Us structured data (the build has no per-page head slot): the Old River organization with the
   founding facts stated on the page, plus the page and breadcrumb. */
(function () {
  var site = location.origin;
  var org = { '@type': 'AutoDealer', '@id': site + '/#organization', name: 'Old River', alternateName: 'OLD RIVER COMPANIES', url: site + '/',
    slogan: 'We Work Harder', foundingDate: '1982-08',
    founder: { '@type': 'Person', name: 'Lee White' },
    foundingLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: 'Woodville', addressRegion: 'MS', addressCountry: 'US' } },
    areaServed: [{ '@type': 'State', name: 'Mississippi' }, { '@type': 'State', name: 'Louisiana' }],
    brand: ['Volvo', 'Mack', 'Hino', 'Isuzu', 'Clement', 'Globe'].map(function (n) { return { '@type': 'Brand', name: n }; }),
    description: 'Old River began in August 1982 when 19 year old Lee White founded the company, selling wire rope and logging supplies from a barn on the family farm in Woodville, Mississippi. In 2001 Old River Supply opened Old River Volvo, and the company today sells and services Volvo, Mack, Hino and Isuzu trucks and carries Clement and Globe trailers.' };
  var graph = [
    org,
    { '@type': 'AboutPage', '@id': site + '/about-us/#page', url: site + '/about-us/', name: 'About Us', about: { '@id': site + '/#organization' },
      isPartOf: { '@type': 'WebSite', url: site + '/', name: 'Old River' } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: site + '/' },
      { '@type': 'ListItem', position: 2, name: 'About Us', item: site + '/about-us/' } ] }
  ];
  var s = document.createElement('script');
  s.type = 'application/ld+json';
  s.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  document.head.appendChild(s);
})();

/* The gallery builds its own thumbnail buttons; give them names that say what they show. */
(function () {
  var dots = document.querySelectorAll('[data-bz-node="sg-dots"] .bz-dot');
  Array.prototype.forEach.call(dots, function (d, i) { d.setAttribute('aria-label', 'Show photo ' + (i + 1) + ' of ' + dots.length); });
})();
