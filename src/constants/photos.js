// The photos in src/assets/originals, with a description for people and search engines that can't see them.
// name: the file's name without .jpg or .png. To add one, put it there and run "npm run images".
export const PHOTOS = {
  hero: { name: 'home-with-finished-roof', alt: 'Home with a finished roof' },
  before: {
    name: 'worn-shingle-roof-before-replacement',
    alt: 'Worn shingle roof before replacement by Alexander Roofing',
    caption: 'Before: worn shingles',
  },
  during: { name: 'new-roof-underlayment', alt: 'New roof underlayment being installed', caption: 'During: new underlayment' },
  after: { name: 'shingle-roof-after-replacement', alt: 'Finished shingle roof after replacement', caption: 'After: finished roof' },
  chimney: {
    name: 'shingle-roof-with-chimney',
    alt: 'Finished gray shingle roof with a chimney and a new ridge cap',
    caption: 'Finished shingle roof',
  },
  ventPipes: {
    name: 'shingle-roof-with-vent-pipes',
    alt: 'Finished shingle roof with sealed vent pipes',
    caption: 'Finished shingle roof',
  },
  turbineVent: {
    name: 'shingle-roof-with-turbine-vent',
    alt: 'Finished shingle roof with a turbine vent along the ridge',
    caption: 'Finished shingle roof',
  },
};
