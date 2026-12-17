/* Leasing page structured data (the build has no per-page head slot): rental and leasing, the
   NationaLease roadside service and the ELD solution, all offered by Old River. Loads only on /leasing. */
(function () {
  var site = location.origin;
  var provider = { '@type': 'AutoDealer', name: 'Old River', url: site + '/', telephone: '+1-601-664-1410' };
  var area = [{ '@type': 'State', name: 'Mississippi' }, { '@type': 'State', name: 'Louisiana' }];
  function cp(name, tel, region) {
    return { '@type': 'ContactPoint', name: name, telephone: tel, email: 'leasing@oldriver.com', contactType: 'leasing', areaServed: region, availableLanguage: 'English' };
  }
  var graph = [
    { '@type': 'Service', '@id': site + '/leasing/#rental-leasing', name: 'Commercial truck rental and leasing',
      serviceType: 'Truck rental, full-service leasing and contract maintenance', provider: provider, areaServed: area,
      description: 'Daily, weekly and long-term rentals, plus full-service leasing and contract maintenance for over-the-road tractors, city tractors, straight trucks, light duty vans and van and refrigerated trailers, from six locations covering Mississippi and Louisiana.',
      availableChannel: { '@type': 'ServiceChannel', serviceUrl: site + '/leasing/#lease-request', servicePhone: [
        cp('Mississippi leasing', '+1-601-664-1410', 'Mississippi'), cp('Louisiana leasing', '+1-337-442-1600', 'Louisiana') ] } },
    { '@type': 'Service', '@id': site + '/leasing/#roadside', name: 'Roadside assistance for leased trucks',
      serviceType: 'Emergency roadside assistance through the NationaLease partnership', provider: provider, areaServed: area,
      description: 'Through the NationaLease partnership: customized vehicle support information, fast response times, pre-approved repair facilities, substitute vehicle availability nationwide, and road service and towing responsibility.' },
    { '@type': 'Service', '@id': site + '/leasing/#eld', name: 'ELD solution (Geotab)',
      serviceType: 'Electronic logging device (ELD) mandate compliance', provider: provider, areaServed: area,
      description: 'Geotab electronic logging devices help commercial vehicle drivers meet the FMCSA ELD mandate and track, manage and share Records of Duty Status (RODS) data.' },
    { '@type': 'WebPage', '@id': site + '/leasing/#page', url: site + '/leasing/', name: 'Leasing',
      about: { '@id': site + '/leasing/#rental-leasing' }, isPartOf: { '@type': 'WebSite', url: site + '/', name: 'Old River' } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: site + '/' },
      { '@type': 'ListItem', position: 2, name: 'Leasing', item: site + '/leasing/' } ] }
  ];
  var s = document.createElement('script');
  s.type = 'application/ld+json';
  s.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  document.head.appendChild(s);
})();
