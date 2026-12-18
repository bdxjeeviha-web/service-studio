document.addEventListener('DOMContentLoaded', async () => {

    const id = new URLSearchParams(location.search).get('service_id');

    const summary = document.getElementById('selected-service');
    const form = document.getElementById('booking-form');
    const slot = document.getElementById('slot');
    const error = document.getElementById('booking-error');
    const confirmation = document.getElementById('confirmation');

    try {

        const rows = await loadDemoServices();
        const service = rows.find(item => item.service_id === id);

        if (!service) {
            summary.innerHTML = `
                <h2>Choose a service first</h2>
                <p>We could not find that selection. Please return to the catalogue.</p>
                <a class="text-link" href="services.html">Browse services →</a>
            `;
            form.hidden = true;
            return;
        }

        summary.innerHTML = `
            <span class="service-icon">${service.icon}</span>
            <p class="eyebrow">${service.category} · ${service.service_id}</p>
            <h2>${service.name}</h2>
            <p>${service.description}</p>

            <div class="summary-details">
                <span>◷ ${service.duration_min} minutes</span>
                <strong>${formatPrice(service.price)} <small>demo price</small></strong>
            </div>
        `;

        service.available_slots.forEach(time => {
            slot.add(new Option(time, time));
        });

        form.addEventListener('submit', event => {

            event.preventDefault();

            error.hidden = true;
            confirmation.hidden = true;

            if (!slot.value) {
                error.textContent = 'Please choose an available time before confirming.';
                error.hidden = false;
                slot.focus();
                return;
            }

            const reference = 'SS-DEMO-' +
                Math.random().toString(36).slice(2, 8).toUpperCase();

            const name = document.getElementById('display-name').value.trim();

            confirmation.innerHTML = `
                <h3>✓ Demo booking confirmed!</h3>

                <p>
                    <strong>${service.name}</strong>
                    at <strong>${slot.value}</strong>.
                </p>

                <p>
                    Reference: <strong>${reference}</strong>
                </p>

                <p>
                    ${name ? `Demo name: ${name} · ` : ''}
                    This is a local-only confirmation.
                    No real appointment was created and no data was sent.
                </p>
            `;

            confirmation.hidden = false;

            confirmation.scrollIntoView({
                behavior: 'smooth',
                block: 'nearest'
            });

        });

    } catch (err) {

        summary.innerHTML = `
            <h2>Unable to load booking</h2>
            <p>Please return to the services page and try again.</p>
            <a class="text-link" href="services.html">Browse services →</a>
        `;

        form.hidden = true;

        error.textContent = 'Something went wrong while loading the booking details.';
        error.hidden = false;

        console.error(err);
    }

});
