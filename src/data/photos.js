const modules = import.meta.glob('/photos/**/*.{jpg,jpeg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
})

const photos = Object.entries(modules)
  .filter(([key]) => !key.toLowerCase().includes('logo'))
  .map(([, value]) => value)

export const photoPaths = photos.length > 0
  ? photos
  : Array.from({ length: 10 }, () => null)

export const hasPhotos = photos.length > 0
