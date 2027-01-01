// "Dieses Motiv anfragen / Request this design" (management, Nilou, 21.12.2026).
// Button on every work in the artist portfolios and the style galleries, form in a dialog,
// e-mail to info@useetattoo.com that names the image. No prices are shown.
// Button label, heading, intro text and field labels are management's wording; do not change without them.
// 21.12.2026 (Yousef/Nilou via Hossein), live 1.1.2027: the option "Genau dieses Motiv / Exactly this design"
// was removed, because the studio tattoos every design only once; a design is always adapted. The first
// intro sentence no longer offers "genau dieses Motiv" either (the rest of the intro is unchanged).
export const motifRequest = {
  de: {
    btn: 'Dieses Motiv anfragen',
    title: 'Dieses Motiv anfragen',
    intro: 'Du möchtest eine Variante dieses Motivs oder erst mehr darüber erfahren? Schick uns deine Anfrage. Jedes Tattoo passen wir an die Person an, die es trägt: Größe, Platzierung und Details stimmt dein Artist mit dir ab, bevor ein Termin entsteht. Die Beratung steht nicht auf der Rechnung, und den Preis kennst du, bevor du einen Termin bestätigst.',
    want: 'Was möchtest du?',
    wantOptions: [
      { v: 'Eine angepasste Variante / An adapted version', label: 'Eine angepasste Variante' },
      { v: 'Erst Infos und Beratung / Information and a consultation first', label: 'Erst Infos und Beratung' },
    ],
    name: 'Name', email: 'E-Mail', phone: 'Telefon / WhatsApp', placement: 'Körperstelle', size: 'Ungefähre Größe', time: 'Wunschzeitraum', message: 'Nachricht',
    optional: 'optional', required: 'Pflichtfeld',
    phPlacement: 'z. B. Unterarm', phSize: 'z. B. 10 cm', phTime: 'z. B. nächsten Monat',
    consent: 'Ich bin einverstanden, dass Usee Tattoo meine Angaben nutzt, um meine Anfrage zu beantworten. Mehr dazu in der <a href="/de/datenschutz/" target="_blank" rel="noopener">Datenschutzerklärung</a>.',
    submit: 'Anfrage senden', sending: 'Wird gesendet …',
    sent: 'Danke! Wir haben deine Anfrage zu diesem Motiv erhalten und melden uns per E-Mail bei dir.',
    sentClose: 'Zurück zur Galerie',
    error: 'Das hat leider nicht geklappt. Bitte versuch es noch einmal oder schreib uns direkt an info@useetattoo.com.',
    close: 'Schließen', imgAlt: 'Ausgewähltes Motiv',
  },
  en: {
    btn: 'Request this design',
    title: 'Request this design',
    intro: 'You want a variation of this design, or first want to know more? Send us your request. Every tattoo is adapted to the person who wears it: your artist agrees size, placement and details with you before an appointment is set. The consultation isn\'t on the invoice, and you know the price before you confirm an appointment.',
    want: 'What would you like?',
    wantOptions: [
      { v: 'Eine angepasste Variante / An adapted version', label: 'An adapted version' },
      { v: 'Erst Infos und Beratung / Information and a consultation first', label: 'Information and a consultation first' },
    ],
    name: 'Name', email: 'Email', phone: 'Phone / WhatsApp', placement: 'Placement', size: 'Approximate size', time: 'Preferred time', message: 'Message',
    optional: 'optional', required: 'required',
    phPlacement: 'e.g. forearm', phSize: 'e.g. 10 cm', phTime: 'e.g. next month',
    consent: 'I agree that Usee Tattoo may use my details to answer my request. More in our <a href="/en/datenschutz/" target="_blank" rel="noopener">privacy policy</a>.',
    submit: 'Send request', sending: 'Sending …',
    sent: 'Thank you! We have received your request for this design and will get back to you by email.',
    sentClose: 'Back to the gallery',
    error: 'Sorry, that did not work. Please try again or email us directly at info@useetattoo.com.',
    close: 'Close', imgAlt: 'Selected design',
  },
};
