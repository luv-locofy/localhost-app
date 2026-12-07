# Travel booking website

Designed in [Hexby](https://hexby.ai/explore/?id=n2Z5wl7yuYIe44Njd2qHHcCtH59QzpHt). Version 2.0, handed off without an approval.

- The idea in Hexby: https://hexby.ai/explore/?id=n2Z5wl7yuYIe44Njd2qHHcCtH59QzpHt
- The review: https://hexby.ai/review/?token=4koTukJc4Qg1ILXfLe_odbITv48Rs883

## What it is

A website for travel booking. The person asked: "Create a website for travel booking". No further details given. Plan: a home page with a search for stays/flights and featured destinations, a search results page with filters, and a booking/checkout page.

## Screens

### Home

Code: [`src/home.tsx`](src/home.tsx)

### Search results

Code: [`src/search-results.tsx`](src/search-results.tsx)

### Checkout

Code: [`src/checkout.tsx`](src/checkout.tsx)

## Components

- **Button**: [`src/button.tsx`](src/button.tsx) (belongs in `components/ui`)
- **Text field**: [`src/text-field.tsx`](src/text-field.tsx) (belongs in `components/forms`)
- **Search bar**: [`src/search-bar.tsx`](src/search-bar.tsx) (belongs in `components/search`)
- **Stay photo**: [`src/stay-photo.tsx`](src/stay-photo.tsx) (belongs in `components/media`)
- **Amenity badge**: [`src/amenity-badge.tsx`](src/amenity-badge.tsx) (belongs in `components/ui`)
- **Stay card**: [`src/stay-card.tsx`](src/stay-card.tsx) (belongs in `components/cards`)
- **Destination card**: [`src/destination-card.tsx`](src/destination-card.tsx) (belongs in `components/cards`)
- **Section heading**: [`src/section-heading.tsx`](src/section-heading.tsx) (belongs in `components/ui`)
- **Site header**: [`src/site-header.tsx`](src/site-header.tsx) (belongs in `components/navigation`)
- **Site footer**: [`src/site-footer.tsx`](src/site-footer.tsx) (belongs in `components/navigation`)
- **Filter chip**: [`src/filter-chip.tsx`](src/filter-chip.tsx) (belongs in `components/filters`)
- **Empty state**: [`src/empty-state.tsx`](src/empty-state.tsx) (belongs in `components/feedback`)
- **Booking summary**: [`src/booking-summary.tsx`](src/booking-summary.tsx) (belongs in `components/cards`)

## Building it

Each screen is a React component styled with Tailwind CSS classes, written to show the design, with sample data in place of real data. Build it into the app with the app's own components, data and routes.

## Seeing it run

`preview/` is the page Hexby shows the screens in. Serve that folder with any static server and open the address it prints:

```sh
npx serve hexby/travel-booking-website/preview
```
