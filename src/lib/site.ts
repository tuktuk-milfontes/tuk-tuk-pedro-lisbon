export const SITE = {
  name: "Tuktukpedrolisbon",
  tagline: "Lisbon Premium Private Tours",
  url: "https://id-preview--75268c68-eeec-4f9e-a69b-99a96010903d.lovable.app",
  phone: "+351 917 218 342",
  phoneHref: "tel:+351917218342",
  whatsapp: "351917218342",
  email: "pedroazevedolemos@gmail.com",
  instagram: "https://www.instagram.com/tuktukpedrolisbon/",
  address: "Rua do Comércio, 39, 1100-150 Lisboa",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Rua+do+Com%C3%A9rcio+39+1100-150+Lisboa",
  mapEmbed: "https://www.google.com/maps?q=Rua+do+Com%C3%A9rcio+39,+1100-150+Lisboa&output=embed",
  // TODO: replace with the verified Google Business Profile link from the operator.
  googleReviews: "https://www.google.com/search?q=Tuktukpedrolisbon",
  complaints: "https://www.livroreclamacoes.pt/",
  rnaat: "67/2026",
};

export function whatsappLink(message: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}
