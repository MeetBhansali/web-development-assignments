
const student = {
    name: "Rahul",
    age: 20,
    course: "JavaScript",
    marks: 85
};

console.log(student);


console.log(student.name);
console.log(student.age);
console.log(student.course);
console.log(student.marks);


const employee = {
    name: "Amit",
    age: 25,
    department: "IT",
    salary: 35000
};

console.log(employee["name"]);
console.log(employee["department"]);
console.log(employee["salary"]);


const product = {
    productName: "Laptop",
    brand: "Dell",
    price: 55000,
    stock: 10
};

console.log(product.productName);
console.log(product.brand);
console.log(product.price);
console.log(product.stock);


{
    const student = {
        name: "Priya",
        age: 21
    };

    student.course = "Python";
    student.marks = 90;
    student.city = "Mumbai";

    console.log(student);
}


const car = {
    brand: "Honda",
    model: "City",
    color: "White",
    price: 1200000
};

car.color = "Black";
car.price = 1300000;
car.model = "Amaze";

console.log(car);


const user = {
    name: "Rahul",
    age: 22,
    email: "rahul@gmail.com",
    password: "rahul123"
};

delete user.password;

console.log(user);


const mobile = {
    brand: "Samsung",
    model: "S24",
    price: 75000
};

console.log("brand" in mobile);
console.log("camera" in mobile);
console.log("price" in mobile);


const book = {
    title: "JavaScript Basics",
    author: "John",
    price: 500,
    pages: 250
};

console.log(Object.keys(book));


console.log(Object.values(book));


let bookEntries = Object.entries(book);

for (let i = 0; i < bookEntries.length; i++) {
    console.log(bookEntries[i][0] + ": " + bookEntries[i][1]);
}


const calculator = {
    num1: 20,
    num2: 10,

    add: function() {
        return this.num1 + this.num2;
    },

    subtract: function() {
        return this.num1 - this.num2;
    },

    multiply: function() {
        return this.num1 * this.num2;
    },

    divide: function() {
        return this.num1 / this.num2;
    }
};

console.log(calculator.add());
console.log(calculator.subtract());
console.log(calculator.multiply());
console.log(calculator.divide());


{
    const student = {
        name: "Rahul",
        age: 20,
        course: "B.Tech CSE",

        introduce: function() {
            console.log("Hello, my name is " + this.name + ".");
            console.log("I am " + this.age + " years old.");
            console.log("I am studying " + this.course + ".");
        }
    };

    student.introduce();
}


const collegeStudent = {
    name: "Amit",
    age: 21,
    course: "B.Tech",
    address: {
        city: "Mumbai",
        state: "Maharashtra",
        pincode: 410210
    }
};

console.log(collegeStudent.name);
console.log(collegeStudent.address.city);
console.log(collegeStudent.address.state);
console.log(collegeStudent.address.pincode);


const laptop = {
    brand: "HP",
    model: "Pavilion",
    price: 65000,
    processor: "Intel i5"
};

const { brand, model, price } = laptop;

console.log(brand);
console.log(model);
console.log(price);
