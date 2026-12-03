export const whatsappHref = "https://wa.me/31612812600";
export const whatsapp =
  "https://wa.me/31612812600?text=Hallo%2C%20ik%20wil%20graag%20een%20klus%20bespreken.";

export const services = [
  {
    id: "verbouwingen",
    title: "Verbouwingen en renovaties",
    description:
      "Ik help je met aanbouwen, ruwbouw en afbouw. Van het aanpassen van een ruimte tot het netjes afwerken van je verbouwing.",
  },
  {
    id: "timmerwerk",
    title: "Timmerwerk op maat",
    description:
      "Ik maak timmerwerk in en om het huis, passend bij jouw woning en wensen. Denk aan houten constructies, wanden en aftimmerwerk.",
  },
  {
    id: "overkappingen",
    title: "Douglas overkappingen en buitenverblijven",
    description:
      "Ik bouw Douglas overkappingen, carports, tuinhuizen en buitenverblijven op maat.",
  },
  {
    id: "schuttingen",
    title: "Schuttingen",
    description:
      "Ik plaats schuttingen op maat. Ook maak ik volledig Douglas schuttingen, afgestemd op jouw tuin.",
  },
  {
    id: "vlonders",
    title: "Vlonders en dakterrassen",
    description:
      "Ik maak vlonders en dakterrassen die passen bij de beschikbare ruimte en jouw wensen.",
  },
  {
    id: "vloeren",
    title: "Vloeren leggen",
    description:
      "Ik leg pvc, laminaat en parket en zorg voor een nette afwerking.",
  },
] as const;

export const projects = [
  {
    title: "Houten overkapping aan een woning",
    image: "/projects/klant-2026/overkapping-aan-woning.webp",
    alt: "Houten balken en staanders van een overkapping aan een woning",
    description:
      "Hier maak ik een houten draagconstructie voor een overkapping aan de achterzijde van een woning.",
    position: "center",
  },
  {
    title: "Vrijstaande overkapping",
    image: "/projects/klant-2026/vrijstaande-overkapping.webp",
    alt: "Vrijstaande houten overkapping in aanbouw in een tuin",
    description:
      "Ik bouw hier de houten constructie van een buitenverblijf op maat.",
    position: "center",
  },
  {
    title: "Overkapping bij een galerij",
    image: "/projects/klant-2026/galerij-overkapping.webp",
    alt: "Overkapping boven de galerij van een appartementencomplex",
    description:
      "Een overkapping bij een galerij van een appartementencomplex.",
    position: "center 55%",
  },
  {
    title: "Timmerwerk in een winkelomgeving",
    image: "/projects/klant-2026/winkel-timmerwerk.webp",
    alt: "Houten regelwerk in een winkelcentrum",
    description:
      "Hier is het houten regelwerk voor een wandconstructie in een winkelomgeving te zien.",
    position: "center",
  },
] as const;

export const albums = [
  {
    title: "Douglas buitenverblijven",
    folder: "douglas-buitenverblijven",
    prefix: "douglas",
    count: 10,
  },
  {
    title: "Douglas en hout-beton schuttingen",
    folder: "douglas-hout-beton-schuttingen",
    prefix: "schutting",
    count: 5,
  },
] as const;
