console.log("Hi!")

const students = [
  { name: 'Ivan', age: 20, score: 80 },
  { name: 'Anna', age: 22, score: 95 },
  { name: 'Oleh', age: 25, score: 60 },
];

let suma = 0;

// посчитать средний возраст 

for (const student of students){
    suma += student.age
}
console.log(suma / students.length)

// посчитать средний возраст 