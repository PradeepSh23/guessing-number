const student = {
  "name": "Nirbhay Nishad",
  "age": 22,
  "course": "BCA",
  "skills": ["C", "Java", "SQL", "React"],
  "address": {
    "city": "Ghaziabad",
    "state": "Uttar Pradesh",
    "country": "India"
  },
  "isGraduated": true
};

console.log("Name:", student.name);
console.log("Age:", student.age);
console.log("Course:", student.course);
console.log("Skills:", student.skills.join(", "));
console.log("City:", student.address.city);
console.log("Graduated:", student.isGraduated);
