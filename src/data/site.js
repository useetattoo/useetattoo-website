export const site = {
  name: 'Usee Tattoo',
  gtm: 'GTM-TFXZ2D2F',
  domain: 'https://useetattoo.com',
  heroImage: '/images/AboutUsee/UseeTattoo.webp',
  booking: {
    consultation: 'https://book.useetattoo.com/Consultation',
    online: 'https://book.useetattoo.com/online-consultation',
    coverup: 'https://www.fresha.com/de/a/usee-tattoo-studio-berlin-neue-kantstrasse-6-hrwzrip0/booking?menu=true&share=true&offerItems=sv:19603606&pId=1394031&dppub=true',
    walkin: 'https://book.useetattoo.com/walk-in-tattoo',
    piercing: 'https://www.fresha.com/de/a/usee-tattoo-studio-berlin-neue-kantstrasse-6-hrwzrip0/booking?menu=true&share=true&offerItems=sv:28816723&pId=1394031&dppub=true&employeeId=3325666',
    // SINGLE Fresha entry point for the Booking Hub "Book via the app" button.
    // Exact URL is still being confirmed by the team, edit only this one value.
        fresha: 'https://www.fresha.com/de/a/usee-tattoo-studio-berlin-neue-kantstrasse-6-hrwzrip0/all-offer?menu=true&pId=1394031',
  },
  // Live-review claim, kept in one place so it is easy to update.
  reviews: { count: '700+', rating: { de: '4,9', en: '4.9' }, de: 'Google-Bewertungen', en: 'Google reviews' },
  // ND-650 (niloo 15.12): a booking button on a page that is NOT the service's own page
  // links to that service page on the site; only the service page itself goes to Fresha.
  servicePage: { consultation: '/consultation/', online: '/consultation/', walkin: '/walk-in/', piercing: '/piercing/', coverup: '/cover-up/' },
  // All bookable services (mirrors the old site's 6 booking buttons). `page` = ND-650 target on the site.
  bookingServices: [
    { de: 'Persönliche Beratung', en: 'Personal consultation', service: 'consultation', page: '/consultation/', url: 'https://book.useetattoo.com/Consultation' },
    { de: 'Online-Beratung', en: 'Online consultation', service: 'online-consultation', page: '/consultation/', url: 'https://book.useetattoo.com/online-consultation' },
    { de: 'Walk-In (selber Tag)', en: 'Same-day walk-in', service: 'walk-in', page: '/walk-in/', url: 'https://book.useetattoo.com/walk-in-tattoo' },
    { de: 'Piercing', en: 'Piercing', service: 'piercing', page: '/piercing/', url: 'https://www.fresha.com/de/a/usee-tattoo-studio-berlin-neue-kantstrasse-6-hrwzrip0/booking?menu=true&share=true&offerItems=sv:28816723&pId=1394031&dppub=true&employeeId=3325666' },
    { de: 'Cover-Up', en: 'Cover-up', service: 'cover-up', page: '/cover-up/', url: 'https://www.fresha.com/de/a/usee-tattoo-studio-berlin-neue-kantstrasse-6-hrwzrip0/booking?menu=true&share=true&offerItems=sv:19603606&pId=1394031&dppub=true' },
    { de: 'Sleeve Tattoo', en: 'Sleeve tattoo', service: 'sleeve', page: '/consultation/', url: 'https://book.useetattoo.com/Consultation' },
  ],
  phone: { display: '+49 30 27979327', href: 'tel:+493027979327' },
  mobile: { display: '+49 176 47615189', href: 'tel:+4917647615189' },
  whatsapp: 'https://wa.me/4917647615189',
  email: { primary: 'info@useetattoo.com', secondary: 'info@useetattoo.com' }, // ND-02: one official address. hello@useetattoo.de is dead; both keys are deliberately identical so no template can print the old domain.
  address: { street: 'Neue Kantstraße 6', zip: '14057', city: 'Berlin', district: 'Charlottenburg' },
  mapQuery: 'Neue+Kantstra%C3%9Fe+6,+14057+Berlin',
  // Cloudinary unsigned upload for the optional design-image field on the contact forms.
  // Both values are PUBLIC and safe in client-side code. Create an UNSIGNED upload preset
  // in the Cloudinary dashboard (Settings > Upload > Upload presets). Until both are filled
  // with real values, the upload field stays hidden and the forms work exactly as before.
  cloudinary: { cloudName: 'lhc8yl1d', uploadPreset: 'useetattoo_web' },
  social: {
    instagram: 'https://www.instagram.com/usee.tattoo',
    instagramHandle: '@usee.tattoo',
    facebook: 'https://www.facebook.com/useetattooo/',
    pinterest: 'https://de.pinterest.com/usee_tattoo/',
    tiktok: 'https://www.tiktok.com/@useetattoofamily',
  },
};
