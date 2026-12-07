(function () {
  var PARTNERS = [
    'Microsoft', 'Veeam', 'Fortinet', 'VMware', 'Cisco',
    'HPE', 'Synology', 'WatchGuard'
  ];

  var row = document.getElementById('partners-row');
  if (!row) return;

  // Render the list twice for seamless infinite loop
  var doubled = PARTNERS.concat(PARTNERS);
  doubled.forEach(function (name) {
    var span = document.createElement('span');
    span.className = 'partner';
    span.textContent = name;
    row.appendChild(span);
  });
})();
