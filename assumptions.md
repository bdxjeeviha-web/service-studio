# Catalogue and assumptions
- The website uses a self-contained fictional 12-service catalogue in `js/data-loader.js`. It works without `fetch()` and therefore also works when opened from a local `file://` path.
- The supplied CSV, data dictionary and validation template are preserved unchanged in `data/` and `evidence/` as original task inputs. The expanded visible catalogue is synthetic demo content, not real provider data.
- Service names, descriptions, prices, durations, slots and IDs are fictional examples.
- Booking is browser-only. It does not call a server, save customer data, send messages or take payment.
