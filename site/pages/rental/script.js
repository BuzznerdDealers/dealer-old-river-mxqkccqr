/* Rental page structured data (the build has no per-page head slot): the rental service with the
   equipment Old River lists on the page, plus the page and breadcrumb. No prices or availability are stated. */
(function () {
  var site = location.origin;
  var provider = { '@type': 'AutoDealer', name: 'Old River', url: site + '/', telephone: '+1-601-664-1410' };
  var equipment = ['Tandem Day Cab', 'Tandem Sleeper', '16FT Box Truck', '20FT Reefer Truck', '24FT Box Truck'];
  var graph = [
    { '@type': 'Service', '@id': site + '/rental/#rental', name: 'Commercial truck rental',
      serviceType: 'Truck rental', provider: provider,
      areaServed: [{ '@type': 'State', name: 'Mississippi' }, { '@type': 'State', name: 'Louisiana' }],
      description: 'Rental trucks from Old River: tandem day cabs, tandem sleepers, 16FT and 24FT box trucks and 20FT reefer trucks. Send a rental request online.',
      availableChannel: { '@type': 'ServiceChannel', serviceUrl: site + '/rental/#rental-request' },
      hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Rental equipment available',
        itemListElement: equipment.map(function (n) { return { '@type': 'Offer', itemOffered: { '@type': 'Service', name: n + ' rental' } }; }) } },
    { '@type': 'WebPage', '@id': site + '/rental/#page', url: site + '/rental/', name: 'Rental',
      about: { '@id': site + '/rental/#rental' }, isPartOf: { '@type': 'WebSite', url: site + '/', name: 'Old River' } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: site + '/' },
      { '@type': 'ListItem', position: 2, name: 'Rental', item: site + '/rental/' } ] }
  ];
  var s = document.createElement('script');
  s.type = 'application/ld+json';
  s.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  document.head.appendChild(s);
})();
