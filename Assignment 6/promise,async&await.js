
function myPromise() {
    return new Promise(function(resolve, reject) {
        resolve("Hello Students");
    });
}

let x = 10;

let promise = new Promise(function(resolve, reject) {
    if (x == 10) {
        resolve("Success");
    } else {
        reject("Something went wrong");
    }
});

function checkAge(age) {
    return new Promise(function(resolve, reject) {
        if (age >= 18) {
            resolve("You can vote");
        } else {
            reject("You cannot vote");
        }
    });
}

function addNumbers(a, b) {
    return new Promise(function(resolve, reject) {
        resolve(a + b);
    });
}

async function greet() {
    return "Welcome to JavaScript";
}

function getData() {
    return new Promise(function(resolve, reject) {
        resolve("Data received successfully");
    });
}

async function displayData() {
    let result = await getData();
    console.log(result);
}

function calculateSum(a, b) {
    return new Promise(function(resolve, reject) {
        resolve(a + b);
    });
}

async function displaySum() {
    let result = await calculateSum(10, 20);
    console.log(result);
}

let marks = 75;

function checkResult() {
    return new Promise(function(resolve, reject) {
        if (marks >= 40) {
            resolve("Pass");
        } else {
            reject("Fail");
        }
    });
}

async function displayResult() {
    try {
        let result = await checkResult();
        console.log(result);
    } catch (error) {
        console.log(error);
    }
}

async function runAll() {

    await myPromise().then(function(message) {
        console.log(message);
    });

    await promise.then(function(message) {
        console.log(message);
    }).catch(function(error) {
        console.log(error);
    });

    await checkAge(20).then(function(message) {
        console.log(message);
    }).catch(function(error) {
        console.log(error);
    });

    await checkAge(15).then(function(message) {
        console.log(message);
    }).catch(function(error) {
        console.log(error);
    });

    await addNumbers(10, 20).then(function(result) {
        console.log(result);
    });

    await greet().then(function(message) {
        console.log(message);
    });

    await displayData();

    await displaySum();

    await displayResult();

    marks = 30;

    await displayResult();
}

runAll();
