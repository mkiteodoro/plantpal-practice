const readings = [
  { name: "Monstera", moisture: 22 },
  { name: "Snake Plant", moisture: 15 },
  { name: "Pothos", moisture: 64 },
];

function needsWater(list) {
  return list.filter((p) => p.moisture < 30);
}
//So it was mentioned that dry soil means moisture below 30 so i just fixed the code to be "<" instead of ">"
console.log("Water these:", needsWater(readings).map((p) => p.name));