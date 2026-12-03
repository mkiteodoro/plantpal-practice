const readings = [
  { name: "Monstera", moisture: 22 },
  { name: "Snake Plant", moisture: 15 },
  { name: "Pothos", moisture: 64 },
  { name: "Boston Fern", moisture: 78 },
  { name: "ZZ Plant", moisture: 12 },
  { name: "Peace Lily", moisture: 30 }, //It does not need water because it is 30, and the condition is below 30 not below & equal to 30.
];

function needsWater(list) {
  return list.filter((p) => p.moisture < 30);
}
//So it was mentioned that dry soil means moisture below 30 so i just fixed the code to be "<" instead of ">"
console.log("Water these:", needsWater(readings).map((p) => p.name));