// Day 1 — Student Profile (full solution)
// Run with: node student-profile.js

// ─── SEGMENT 1: Variables & Data Types ───────────────────────────────────────
let name = "Alex";
let age = 22;
let isEnrolled = true;
let grade = 74;

console.log("Name:", name);
console.log("Age:", age);
console.log("Enrolled:", isEnrolled);
console.log("Grade:", grade);

// ─── SEGMENT 2: Conditions ───────────────────────────────────────────────────
if (grade >= 60) {
  console.log(name + " passed!");
} else {
  console.log(name + " did not pass. Keep going!");
}

if (age >= 18) {
  console.log(name + " is an adult.");
} else {
  console.log(name + " is a minor.");
}

// ─── SEGMENT 3: Arrays ───────────────────────────────────────────────────────
let subjects = ["Math", "English", "Programming", "History"];

console.log("Subjects:", subjects);
console.log("First subject:", subjects[0]);
console.log("Number of subjects:", subjects.length);

// ─── SEGMENT 4: for loop ─────────────────────────────────────────────────────
for (let i = 0; i < subjects.length; i++) {
  console.log("Subject " + (i + 1) + ": " + subjects[i]);
}
