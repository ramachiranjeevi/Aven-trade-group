// Mobile menu
const menuBtn = document.querySelector('.menu-btn');
const nav = document.getElementById('nav');
if (menuBtn && nav) {
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
}

// Pre-select a product when arriving from a product link (contact.html?product=Bananas)
const params = new URLSearchParams(window.location.search);
const productSelect = document.getElementById('product');
if (productSelect && params.get('product')) {
  const wanted = params.get('product');
  const match = [...productSelect.options].find((o) => o.value === wanted);
  if (match) productSelect.value = match.value;
}

// Quote form: validate, then open the visitor's email app with the request filled in.
// Replace the placeholder address below with your real business email.
const QUOTE_EMAIL = '[your-email]@aventradegroup.com';
const form = document.getElementById('quote-form');
if (form) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());

    // Honeypot: a hidden field real visitors never fill in
    if (data.website) return;

    const errors = {
      name: data.name.trim() ? '' : 'Please enter your name',
      email: emailPattern.test(data.email.trim()) ? '' : 'Please enter a valid email',
      product: data.product ? '' : 'Please choose a product',
    };
    for (const key of Object.keys(errors)) {
      const slot = form.querySelector(`[data-for="${key}"]`);
      if (slot) slot.textContent = errors[key];
    }
    if (Object.values(errors).some(Boolean)) return;

    const body = [
      `Name: ${data.name}`,
      `Company: ${data.company || '-'}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone || '-'}`,
      `Product: ${data.product}`,
      `Destination: ${data.market || '-'}`,
      `Quantity: ${data.quantity || '-'}`,
      '',
      data.message || '',
    ].join('\n');
    const subject = encodeURIComponent(`Quote request: ${data.product} (${data.name})`);
    window.location.href = `mailto:${QUOTE_EMAIL}?subject=${subject}&body=${encodeURIComponent(body)}`;
  });
}
