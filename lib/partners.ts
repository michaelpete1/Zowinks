const partners = [
  // Valid through the stated day in West Africa Time (UTC+1).
  { name: "Dell Technologies", image: "/DT_AuthorizedPartner_Blue.jpg.jpeg", expiry: Date.UTC(2027, 0, 29, 23), date: "29 Jan 2027", label: "Authorized Tier Partner" },
  { name: "Lenovo", image: "/Lenovo360_Emblem_Authorized.webp", expiry: Date.UTC(2027, 2, 31, 23), date: "31 Mar 2027", label: "360 Authorized" },
];

export function getActivePartners(now = Date.now()) {
  return partners.filter((partner) => now < partner.expiry);
}
