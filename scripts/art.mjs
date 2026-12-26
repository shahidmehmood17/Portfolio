import sharp from "sharp";
const series = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const art = {
  skyroute: [
    "#071327",
    "#396ebb",
    series(
      44,
      (i) =>
        '<ellipse cx="1240" cy="1030" rx="' +
        (40 + 17 * i) +
        '" ry="780" stroke="#89b9fa" opacity=".42"/>',
    ) +
      series(
        32,
        (i) =>
          '<path d="M 460 ' +
          (1040 - i * 21) +
          " Q1240 " +
          (1480 - i * 40) +
          " 2020 " +
          (1040 - i * 21) +
          '" stroke="#adcdff" opacity=".55"/>',
      ) +
      '<path d="M 520 770 Q 1100 -380 1720 490" stroke="white" stroke-width="5"/><circle cx="1720" cy="490" r="12" fill="white"/><path transform="translate(1160 198) rotate(12)" fill="white" d="M0 -6L-56 -83H-32L46 -8Q103 0 46 8L-32 83H-56L0 6H-49L-71 29H-84L-73 0L-84 -29H-71L-49 -6Z"/>',
  ],
  motionlab: [
    "#1c0b37",
    "#ae4afd",
    series(
      88,
      (i) =>
        '<rect x="870" y="110" width="790" height="790" rx="' +
        (50 + i * 3) +
        '" transform="rotate(' +
        i * 1.43 +
        " 1265 505) scale(" +
        (1 - i * 0.009) +
        ") translate(" +
        i * 10 +
        " " +
        i * 8 +
        ')" stroke="hsl(' +
        (23 + i * 2) +
        ',100%,73%)" stroke-width="8"/>',
    ),
  ],
  "suv-music": [
    "#061d17",
    "#227365",
    series(158, (i) => {
      const h = 60 + Math.abs(Math.cos(i * 0.071) * Math.sin(i * 0.29)) * 410;
      return (
        '<path stroke="hsl(' +
        (55 + i * 0.8) +
        ',90%,72%)" stroke-width="7" stroke-linecap="round" d="M' +
        i * 13 +
        " " +
        (540 - h) +
        "v" +
        2 * h +
        '"/>'
      );
    }),
  ],
};
for (const [name, [bg, color, body]] of Object.entries(art)) {
  await sharp(
    Buffer.from(
      '<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" fill="none"><defs><radialGradient id="g" cx="65%" cy="52%" r="60%"><stop stop-color="' +
        color +
        '"/><stop offset="1" stop-color="' +
        bg +
        '"/></radialGradient></defs><rect width="100%" height="100%" fill="url(#g)"/>' +
        body +
        "</svg>",
    ),
  )
    .webp({ quality: 92 })
    .toFile("public/images/" + name + ".webp");
}
