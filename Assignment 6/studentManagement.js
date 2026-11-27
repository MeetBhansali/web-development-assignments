
const students = [
    { id: 1, name: "Rahul", age: 20, marks: 85, course: "JavaScript" },
    { id: 2, name: "Priya", age: 21, marks: 72, course: "Python" },
    { id: 3, name: "Amit", age: 19, marks: 91, course: "Java" },
    { id: 4, name: "Sneha", age: 22, marks: 65, course: "JavaScript" },
    { id: 5, name: "Rohan", age: 20, marks: 45, course: "Python" }
];

console.log("1. All students:", students);

console.log("2. Total students:", students.length);

students.push({ id: 6, name: "Neha", age: 20, marks: 75, course: "Java" });
console.log("3. After adding at the end:", students);

students.unshift({ id: 7, name: "Karan", age: 21, marks: 80, course: "Python" });
console.log("4. After adding at the beginning:", students);

students.shift();
console.log("5. After removing the first student:", students);

students.pop();
console.log("6. After removing the last student:", students);

let priyaIndex = students.findIndex(function(student) {
    return student.name === "Priya";
});
console.log("7. Index of Priya:", priyaIndex);

let amitExists = students.some(function(student) {
    return student.name === "Amit";
});
console.log("8. Amit exists:", amitExists);


let studentNames = students.map(function(student) {
    return student.name;
});
console.log("9. Student names:", studentNames);

let bonusStudents = students.map(function(student) {
    return {
        id: student.id,
        name: student.name,
        age: student.age,
        marks: student.marks + 5,
        course: student.course
    };
});
console.log("10. Students with bonus marks:", bonusStudents);

let capitalNames = students.map(function(student) {
    return student.name.toUpperCase();
});
console.log("11. Uppercase names:", capitalNames);


let above80 = students.filter(function(student) {
    return student.marks > 80;
});
console.log("12. Students above 80:", above80);

let below50 = students.filter(function(student) {
    return student.marks < 50;
});
console.log("13. Students below 50:", below50);

let javascriptStudents = students.filter(function(student) {
    return student.course === "JavaScript";
});
console.log("14. JavaScript students:", javascriptStudents);


let firstAbove90 = students.find(function(student) {
    return student.marks > 90;
});
console.log("15. First student above 90:", firstAbove90);

let studentWithId3 = students.find(function(student) {
    return student.id === 3;
});
console.log("16. Student with ID 3:", studentWithId3);


let totalMarks = students.reduce(function(total, student) {
    return total + student.marks;
}, 0);
console.log("17. Total marks:", totalMarks);

let averageMarks = totalMarks / students.length;
console.log("18. Average marks:", averageMarks);

let highestMarks = students.reduce(function(highest, student) {
    if (student.marks > highest) {
        return student.marks;
    }
    return highest;
}, students[0].marks);
console.log("19. Highest marks:", highestMarks);

let lowestMarks = students.reduce(function(lowest, student) {
    if (student.marks < lowest) {
        return student.marks;
    }
    return lowest;
}, students[0].marks);
console.log("20. Lowest marks:", lowestMarks);


let someoneAbove90 = students.some(function(student) {
    return student.marks > 90;
});
console.log("21. Someone scored above 90:", someoneAbove90);

let allPassed = students.every(function(student) {
    return student.marks >= 35;
});
console.log("22. All students passed:", allPassed);


let ascending = students.slice().sort(function(a, b) {
    return a.marks - b.marks;
});
console.log("23. Marks low to high:", ascending);

let descending = students.slice().sort(function(a, b) {
    return b.marks - a.marks;
});
console.log("24. Marks high to low:", descending);

let alphabetically = students.slice().sort(function(a, b) {
    return a.name.localeCompare(b.name);
});
console.log("25. Names A to Z:", alphabetically);


let firstThree = students.slice(0, 3);
console.log("26. First three students:", firstThree);

let studentsCopy = students.slice();

studentsCopy.splice(2, 1);
console.log("27. After removing middle student:", studentsCopy);

studentsCopy.splice(1, 0, {
    id: 6, name: "Anjali", age: 19, marks: 78, course: "Java"
});
console.log("28. After adding at second position:", studentsCopy);


let topper = students.reduce(function(best, student) {
    if (student.marks > best.marks) {
        return student;
    }
    return best;
}, students[0]);
console.log("29. Class topper:", topper);

let totalAge = students.reduce(function(total, student) {
    return total + student.age;
}, 0);

let averageAge = totalAge / students.length;
console.log("30. Average age:", averageAge);

let courseCounts = students.reduce(function(counts, student) {
    if (counts[student.course] === undefined) {
        counts[student.course] = 1;
    } else {
        counts[student.course] = counts[student.course] + 1;
    }
    return counts;
}, {});
console.log("31. Students in each course:", courseCounts);

let aboveAverageNames = students.filter(function(student) {
    return student.marks > averageMarks;
}).map(function(student) {
    return student.name;
});
console.log("32. Names above average marks:", aboveAverageNames);

let namesAndCourses = students.map(function(student) {
    return {
        name: student.name,
        course: student.course
    };
});
console.log("33. Names and courses:", namesAndCourses);

let reversedStudents = students.slice().reverse();
console.log("34. Reversed students:", reversedStudents);

let joinedNames = studentNames.join(", ");
console.log("35. Joined student names:", joinedNames);

let courseNames = students.map(function(student) {
    return student.course;
});

let uniqueCourses = courseNames.filter(function(course, index) {
    return courseNames.indexOf(course) === index;
});
console.log("36. Unique courses:", uniqueCourses);

let namesStartingWithR = students.filter(function(student) {
    return student.name.startsWith("R");
});
console.log("37. Names starting with R:", namesStartingWithR);

let passedStudents = students.filter(function(student) {
    return student.marks >= 35;
});

let failedStudents = students.filter(function(student) {
    return student.marks < 35;
});

let report = {
    totalStudents: students.length,
    passedStudents: passedStudents.length,
    failedStudents: failedStudents.length,
    highestMarks: highestMarks,
    lowestMarks: lowestMarks,
    averageMarks: averageMarks,
    topperName: topper.name
};

console.log("38. Student report:", report);
