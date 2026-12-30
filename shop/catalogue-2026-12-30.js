// Tre nuovi modelli: immagini originali del catalogo, senza ritocchi alla grafica.
Object.assign(gallerySets, {
  art_ph245: [
    'catalogue-media/2026-12-30/leaf-kiss-front.png',
    'catalogue-media/2026-11-22/b482efe2ef2d6973.webp',
    'catalogue-media/2026-12-30/leaf-kiss-worn.png'
  ],
  art_ph246: [
    'catalogue-media/2026-12-30/italy-football-front.png',
    'catalogue-media/2026-12-26/black-back.webp',
    'catalogue-media/2026-12-30/italy-football-worn.png'
  ],
  art_jb031: [
    'catalogue-media/2026-12-30/bologna-spectrum-front.png',
    'catalogue-media/2026-12-26/black-back.webp',
    'catalogue-media/2026-12-30/bologna-spectrum-worn.png'
  ]
});

const catalogueAdditions20261230 = {
  products: [
    {
      id: 'art_ph245', code: 'PH245', title: 'LEAF KISS',
      cat: 'PH2 LAB DESIGN', tag: 'PH2 LAB',
      description: 'PH2 LAB · LEAF KISS',
      views: ['Fronte', 'Retro', 'Indossata'], color: 'Bianco',
      coverScale: 1.7526, coverScaleMobile: 1.7088
    },
    {
      id: 'art_ph246', code: 'PH246', title: 'ITALY FOOTBALL',
      cat: 'PH2 LAB DESIGN', tag: 'PH2 LAB',
      description: 'PH2 LAB · ITALY FOOTBALL',
      views: ['Fronte', 'Retro', 'Indossata'], color: 'Nero',
      coverScale: 1.7526, coverScaleMobile: 1.7088
    },
    {
      id: 'art_jb031', code: 'JB031', title: 'BOLOGNA SPECTRUM',
      cat: 'CITY COLLECTION', tag: 'JUST BOLOGNA',
      description: 'JUST BOLOGNA · BOLOGNA SPECTRUM',
      views: ['Fronte', 'Retro', 'Indossata'], color: 'Nero',
      coverScale: 1.7526, coverScaleMobile: 1.7088
    }
  ],
  colors: {PH245: 'Bianco', PH246: 'Nero', JB031: 'Nero'},
  mockupFraming: {
    'catalogue-media/2026-12-30/leaf-kiss-front.png': {width: 2400, height: 1800, garmentHeight: 1565},
    'catalogue-media/2026-12-30/italy-football-front.png': {width: 2400, height: 1800, garmentHeight: 1565},
    'catalogue-media/2026-12-30/bologna-spectrum-front.png': {width: 2400, height: 1800, garmentHeight: 1565}
  }
};
