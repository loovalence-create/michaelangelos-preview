// Builds a text message from the enquiry form. Nothing is sent or stored by the website.
document.querySelectorAll('form.enquiry').forEach(function (form) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var lines = ["Hi Michaelangelo's, " + form.dataset.kind.toLowerCase() + " enquiry."];
    new FormData(form).forEach(function (value, key) {
      if (value) lines.push((key === 'Details' ? 'Details' : key) + ': ' + value);
    });
    window.location.href = 'sms:' + form.dataset.sms + '?&body=' + encodeURIComponent(lines.join('\n'));
  });
});
