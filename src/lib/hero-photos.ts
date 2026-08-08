export const heroPhotos = [
  "/photos/01.jpeg",
  "/photos/02.jpeg",
  "/photos/03.jpeg",
  "/photos/04.jpeg",
  "/photos/05.jpeg",
  "/photos/06.jpeg",
  "/photos/07.jpeg",
  "/photos/08.jpeg",
  "/photos/09.jpeg",
  "/photos/10.jpeg",
  "/photos/11.jpeg",
  "/photos/12.jpeg",
  "/photos/extra/IMG_9352.jpg",
  "/photos/extra/IMG_9357.jpg",
  "/photos/extra/IMG_9372.jpg",
  "/photos/extra/IMG_9373.jpg",
  "/photos/extra/IMG_9374.jpg",
  "/photos/extra/IMG_9375.jpg",
  "/photos/extra/IMG_9376.jpg",
  "/photos/extra/IMG_9392.jpg",
  "/photos/extra/IMG_9393.jpg",
  "/photos/extra/a.jpg",
  "/photos/extra/b.jpg",
  "/photos/extra/c.jpg",
  "/photos/extra/d.jpg",
];

export function nextPhotoIndex(current: number, total: number, avoid: number[]) {
  if (total <= 1) return 0;
  let next = current;
  let tries = 0;
  while ((next === current || avoid.includes(next)) && tries < 20) {
    next = Math.floor(Math.random() * total);
    tries += 1;
  }
  return next;
}

export function pickDistinct(count: number) {
  const pool = Array.from({ length: heroPhotos.length }, (_, i) => i);
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
}
