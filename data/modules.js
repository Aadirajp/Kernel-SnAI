// data/modules.js
// Combines all 21 syllabus modules (Lectures 1–21) in exact NST Pune / ADYPU Semester 1 order.
window.SAI_MODULES = [
  ...(window.SAI_MODULES_PART1 || []),
  ...(window.SAI_MODULES_PART2 || []),
  ...(window.SAI_MODULES_PART3 || [])
];
