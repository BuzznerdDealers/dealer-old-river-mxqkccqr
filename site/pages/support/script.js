/* Support page structured data (the build has no per-page head slot): one 24-hour roadside
   assistance service, with each manufacturer's number as a ContactPoint. Loads only on /support. */
(function () {
  var site = location.origin;
  var provider = { '@type': 'AutoDealer', name: 'Old River', url: site + '/', telephone: '+1-601-664-1410' };
  function cp(name, tel, brand) {
    return { '@type': 'ContactPoint', name: name, telephone: tel, contactType: 'roadside assistance',
      areaServed: ['US', 'CA'], availableLanguage: 'English', description: brand + ' roadside assistance, available around the clock' };
  }
  var graph = [
    { '@type': 'Service', '@id': site + '/support/#roadside', name: '24 hour roadside assistance',
      serviceType: 'Roadside assistance for Volvo, Isuzu and Mack trucks', provider: provider,
      areaServed: [{ '@type': 'Country', name: 'United States' }, { '@type': 'Country', name: 'Canada' }],
      hoursAvailable: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '00:00', closes: '23:59' },
      description: 'If you cannot reach Old River or another dealer, Volvo Action Service, Isuzu roadside assistance and Mack OneCall provide round-the-clock help for drivers on the road.',
      availableChannel: { '@type': 'ServiceChannel', servicePhone: [
        cp('Volvo Action Service', '+1-800-528-6586', 'Volvo'),
        cp('Isuzu roadside assistance', '+1-866-441-9659', 'Isuzu'),
        cp('Mack OneCall', '+1-800-866-1177', 'Mack') ] } },
    { '@type': 'WebPage', '@id': site + '/support/#page', url: site + '/support/', name: 'Support',
      about: { '@id': site + '/support/#roadside' }, isPartOf: { '@type': 'WebSite', url: site + '/', name: 'Old River' } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: site + '/' },
      { '@type': 'ListItem', position: 2, name: 'Service', item: site + '/service/' },
      { '@type': 'ListItem', position: 3, name: 'Support', item: site + '/support/' } ] }
  ];
  var s = document.createElement('script');
  s.type = 'application/ld+json';
  s.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  document.head.appendChild(s);
})();
