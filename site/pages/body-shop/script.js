/* Body Shop page.
   1. The design shows the shop already chosen, so drop the empty "Choose…" entry once the page has script.
      Without script the empty entry stays and the field's own validation asks for a choice.
   2. Structured data for this page (the build has no per-page head slot). */
(function () {
  var sel = document.querySelector('[data-bz-node="bs-form"] select');
  if (sel) {
    var blank = sel.querySelector('option[value=""]');
    if (blank && sel.options.length > 1) { sel.removeChild(blank); sel.selectedIndex = 0; }
  }
  var site = location.origin;
  var graph = [
    { '@type': 'AutoBodyShop', '@id': site + '/body-shop/#body-shop', name: 'Old River Body Shop',
      url: site + '/body-shop/', telephone: '+1-601-664-1410',
      parentOrganization: { '@type': 'AutoDealer', name: 'Old River' },
      address: { '@type': 'PostalAddress', streetAddress: '101 Old Hwy 49 S', addressLocality: 'Richland', addressRegion: 'MS', postalCode: '39218', addressCountry: 'US' },
      areaServed: ['Mississippi', 'Louisiana'] },
    { '@type': 'WebPage', '@id': site + '/body-shop/#page', url: site + '/body-shop/', name: 'Body Shop',
      about: { '@id': site + '/body-shop/#body-shop' } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: site + '/' },
      { '@type': 'ListItem', position: 2, name: 'Body Shop', item: site + '/body-shop/' } ] }
  ];
  var s = document.createElement('script');
  s.type = 'application/ld+json';
  s.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  document.head.appendChild(s);
})();
