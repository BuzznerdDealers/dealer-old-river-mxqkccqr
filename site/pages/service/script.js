/* Service page: structured data (Service + branches + breadcrumb). The build has no per-page head slot,
   so the JSON-LD is added here; this file only loads on /service. */
(function () {
  var site = location.origin;
  var provider = { '@type': 'AutoDealer', name: 'Old River', url: site + '/', telephone: '+1-601-664-1410' };
  var areas = ['Jackson, MS', 'Laurel, MS', 'Hattiesburg, MS', 'Baton Rouge, LA', 'New Orleans, LA', 'Lafayette, LA', 'Lake Charles, LA'];
  function branch(name, street, city, region, tel) {
    return { '@type': 'AutoRepair', name: name, parentOrganization: { '@type': 'AutoDealer', name: 'Old River' },
      telephone: tel, address: { '@type': 'PostalAddress', streetAddress: street, addressLocality: city, addressRegion: region, addressCountry: 'US' } };
  }
  var graph = [
    { '@type': 'Service', '@id': site + '/service/#service', name: 'Heavy truck service and repair',
      serviceType: 'Diesel truck and trailer service', provider: provider,
      description: 'Factory-trained technicians service and repair Mack, Volvo, Hino and Isuzu trucks and Clement, Globe and other trailers across Mississippi and Louisiana, with mobile onsite service in Lake Charles, LA.',
      areaServed: areas.map(function (a) { return { '@type': 'City', name: a }; }),
      availableChannel: { '@type': 'ServiceChannel', servicePhone: { '@type': 'ContactPoint', telephone: '+1-844-653-7487', contactType: 'customer service' }, serviceUrl: site + '/service-request' } },
    branch('Old River - Richland (135 Old Hwy 49 S)', '135 Old Hwy 49 S', 'Richland', 'MS', '+1-601-664-1410'),
    branch('Old River - Richland (139 Old Hwy 49 S)', '139 Old Hwy 49 S', 'Richland', 'MS', '+1-601-664-1410'),
    branch('Old River - Richland (101 Old Hwy 49 S)', '101 Old Hwy 49 S', 'Richland', 'MS', '+1-601-983-1327'),
    branch('Old River - Laurel', '2826 Industrial Blvd', 'Laurel', 'MS', '+1-601-651-5118'),
    branch('Old River - Baton Rouge', '2421 Monterrey Dr', 'Baton Rouge', 'LA', '+1-225-932-0221'),
    branch('Old River - St. Rose (New Orleans)', '10459 Airline Hwy.', 'St. Rose', 'LA', '+1-800-969-6225'),
    branch('Old River - Jennings', '3346 North Frontage Road', 'Jennings', 'LA', '+1-877-237-0448'),
    branch('Old River - Lake Charles (mobile onsite service only)', '2309 Hwy 397', 'Lake Charles', 'LA', '+1-337-494-4316'),
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: site + '/' },
      { '@type': 'ListItem', position: 2, name: 'Service', item: site + '/service/' } ] }
  ];
  var s = document.createElement('script');
  s.type = 'application/ld+json';
  s.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  document.head.appendChild(s);
})();
