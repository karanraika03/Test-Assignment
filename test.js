// console.log("hey");

let students = [
    { name: "Aman", DE: 70, Java: 65, Eng: 75 },
    { name: "Mohan", DE: 55, Java: 60, Eng: 45 },
    { name: "Karan", DE: 85, Java: 92, Eng: 90 }
];
// console.log(students);

// Calculate Total Marks of Each Student
console.log("Calculate the toal marks");
students.forEach(s => {
    s.total = s.DE + s.Java + s.Eng;
});

students.forEach(s => {
    console.log(`${s.name} total: ${s.total}`);
});



console.log("Find Highest marks");
let highest = students[0];

students.forEach(s => {
    if (s.total > highest.total) {
        highest = s;
    }
});

console.log(`Highest Marks Obtained: ${highest.name}, Marks: ${highest.total}`);


//scored more than 60
console.log("scored more than 60");
let scoredStudents = students
    .filter(s => s.DE > 60 && s.Java > 60 && s.Eng > 60);
// .map(({ name, DE, Java, Eng }) => ({ name, DE, Java, Eng }));
console.log(scoredStudents);

// Count how many students passed in JavaScript (pass = marks ≥ 40)
console.log("passed student in java");
let passCount = students.filter(s => s.Java >= 40).length;
console.log(passCount);

//Make a new list where each student has a grade based on total marks:
console.log("grade based");
let gradedStudents = students.map(s => {
    let grade = s.total >= 200 ? 'A' :
        s.total >= 150 ? 'B' :
            'C';

    return { name: s.name, grade: grade };
});

console.log(gradedStudents);

//Take any one student and extract only their 
// js and react marks using property picking (destructuring concept)
console.log("java and eng marks");
let { Java, Eng } = students[1];
console.log(Java, Eng);

//Make a copy of one student and modify only their js 
// marks without touching the original student object.
console.log("make a copy then modify");
let updatedStudent = { ...students[2], Java: 99 };
console.log(updatedStudent);

// Find students whose names start with the letter A or M.
console.log("Name started with...");
let selected = students.filter(s =>
    s.name.startsWith('A') ||
    s.name.startsWith('M'));
console.log(selected);

//Create a summary:
console.log("Create a summary:");
let totalStudents = students.length;

let highestMarks = students[0];

students.forEach(s => {
  if(s.total > highestMarks.total){
    highestMarks = s;
  }
});

let avgJavaMarks = students.reduce((sum,s) => sum+s.Java,0) / students.length;

let summary = {
  totalStudents,
  highestMarks: highestMarks.name + " (" + highestMarks.total + " marks)",
  avgJavaMarks
};
console.log(summary);



