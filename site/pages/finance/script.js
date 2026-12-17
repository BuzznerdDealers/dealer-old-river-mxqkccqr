/* Finance page script. Three jobs, all because the renderer has no hook for them:
   1. Section headings and group labels inside the application form (a form is one flat field list, so
      the real <h3>/labels that divide it into sections are placed here, before the field they introduce).
   2. Distinct accessible names for the repeated address / reference / term fields.
   3. The payment calculator, and the page's structured data. */
(function () {
  'use strict';

  /* ---- 1. form sections ---- */
  var form = document.querySelector('[data-bz-node="fn-form"] form');
  function before(fieldId, node) {
    var f = form && form.querySelector('[data-bz-field="' + fieldId + '"]');
    if (f) f.parentNode.insertBefore(node, f);
  }
  function el(tag, cls, html) { var n = document.createElement(tag); n.className = cls; n.innerHTML = html; return n; }
  var REQ = ' <span class="fn-req">(Required)</span>';
  if (form) {
    var H = function (id, text) { before(id, el('h3', 'fn-sec', text)); };
    var G = function (id, text, req, cls) { before(id, el('p', 'fn-group' + (cls ? ' ' + cls : ''), text + (req ? REQ : ''))); };
    H('fn-vehicle-type', 'Vehicle Information');
    H('fn-first', 'Your Contact Information');
    before('fn-first', el('p', 'fn-note', 'Name As It Appears on Driver\u2019s License'));
    G('fn-first', 'Name', true, 'fn-group--name');
    H('fn-addr-street', 'Physical Address Information');
    G('fn-addr-street', 'Physical Address', true);
    H('fn-business-name', 'Are You a Homeowner:');
    H('fn-housing', 'Housing Information');
    G('fn-res-years', 'Time at Current Residence');
    H('fn-prev-street', 'Previous Residence (If less than 5 years at current residence...)');
    G('fn-prev-street', 'Address');
    G('fn-prev-years', 'How long at Previous Residence');
    H('fn-bank1', 'Banking Information');
    H('fn-occupation', 'Employer Information');
    G('fn-emp-street', 'Employer Address', true);
    G('fn-emp-years', 'Time at Employer');
    H('fn-comments', 'Additional Comments');
    H('fn-ref1-name', 'References');
    [2, 3, 4].forEach(function (n) { before('fn-ref' + n + '-name', el('hr', 'fn-sep', '')); });

    /* ---- 2. accessible names for repeated labels ---- */
    var names = { addr: 'Physical address', prev: 'Previous residence', emp: 'Employer address' };
    var parts = { street: 'street address', city: 'city', state: 'state, province or region', zip: 'ZIP or postal code', country: 'country' };
    Object.keys(names).forEach(function (p) {
      Object.keys(parts).forEach(function (k) {
        var i = form.querySelector('#fn-' + p + '-' + k);
        if (i) i.setAttribute('aria-label', names[p] + ' ' + parts[k]);
      });
    });
    var label = function (id, t) { var i = form.querySelector('#' + id); if (i) i.setAttribute('aria-label', t); };
    label('fn-res-years', 'Time at current residence, years'); label('fn-res-months', 'Time at current residence, months');
    label('fn-prev-years', 'Time at previous residence, years'); label('fn-prev-months', 'Time at previous residence, months');
    label('fn-emp-years', 'Time at employer, years'); label('fn-emp-months', 'Time at employer, months');
    label('fn-bank1', 'Name of bank, account 1'); label('fn-acct1', 'Account type, account 1');
    label('fn-bank2', 'Name of bank, account 2'); label('fn-acct2', 'Account type, account 2');
    label('fn-first', 'First name'); label('fn-middle', 'Middle name'); label('fn-last', 'Last name');
    [1, 2, 3, 4].forEach(function (n) {
      label('fn-ref' + n + '-name', 'Reference ' + n + ' name'); label('fn-ref' + n + '-phone', 'Reference ' + n + ' phone');
      label('fn-ref' + n + '-city', 'Reference ' + n + ' city'); label('fn-ref' + n + '-state', 'Reference ' + n + ' state');
    });
    /* the SSN is typed, not autofilled or remembered */
    var ssn = form.querySelector('#fn-ssn'); if (ssn) { ssn.setAttribute('autocomplete', 'off'); ssn.setAttribute('maxlength', '11'); ssn.setAttribute('pattern', '\\d{3}-?\\d{2}-?\\d{4}'); ssn.setAttribute('title', 'Nine digits, for example 123-45-6789'); }
  }

  /* ---- 3. payment calculator ---- */
  var calc = document.querySelector('[data-fin-calc]');
  if (calc) {
    var inp = {}, rng = {}, out = {};
    [].forEach.call(calc.querySelectorAll('[data-fc]'), function (i) { inp[i.getAttribute('data-fc')] = i; });
    [].forEach.call(calc.querySelectorAll('[data-fc-range]'), function (i) { rng[i.getAttribute('data-fc-range')] = i; });
    [].forEach.call(calc.querySelectorAll('[data-fc-out]'), function (o) { out[o.getAttribute('data-fc-out')] = o; });
    var num = function (k) { var v = parseFloat(inp[k].value); return isFinite(v) && v > 0 ? v : 0; };
    var fmt = function (v, d) { return v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }); };
    var compute = function () {
      var price = num('price'), down = num('down'), tax = num('tax'), rate = num('rate');
      var months = Math.max(1, Math.round(num('months')));
      var loan = Math.max(0, price * (1 + tax / 100) - down);
      var i = rate / 1200;
      var pay = i === 0 ? loan / months : loan * i / (1 - Math.pow(1 + i, -months));
      var interest = Math.max(0, pay * months - loan);
      out.loan.textContent = fmt(loan, 0);
      out.payment.textContent = fmt(pay, 2);
      out.principal.textContent = fmt(loan, 0);
      out.interest.textContent = fmt(interest, 2);
    };
    Object.keys(inp).forEach(function (k) {
      inp[k].addEventListener('input', function () { if (rng[k]) rng[k].value = inp[k].value; compute(); });
      if (rng[k]) rng[k].addEventListener('input', function () { inp[k].value = rng[k].value; compute(); });
    });
    compute();
  }

  /* ---- structured data ---- */
  var site = location.origin;
  var graph = [
    { '@type': 'WebPage', '@id': site + '/finance/#page', url: site + '/finance/', name: 'Finance', inLanguage: 'en-US',
      description: 'Truck financing from the Old River finance department, with a financing application and a payment calculator.',
      isPartOf: { '@type': 'WebSite', url: site + '/', name: 'Old River' }, breadcrumb: { '@id': site + '/finance/#breadcrumb' },
      about: { '@id': site + '/#organization' } },
    { '@type': 'AutoDealer', '@id': site + '/#organization', name: 'Old River', url: site + '/',
      contactPoint: { '@type': 'ContactPoint', contactType: 'Finance', name: 'Amanda Blough', telephone: '+1-601-664-1410', email: 'amanda.blough@oldriver.com' } },
    { '@type': 'BreadcrumbList', '@id': site + '/finance/#breadcrumb', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: site + '/' },
      { '@type': 'ListItem', position: 2, name: 'Finance', item: site + '/finance/' } ] }
  ];
  var s = document.createElement('script');
  s.type = 'application/ld+json';
  s.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  document.head.appendChild(s);
})();
