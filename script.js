// 1. Create an array of 3 student names and add one more using push().
let  student=["Danish" , "Ajma" , "Kamil"];
student.push("Ahmed")
console.log(student);

// 2. Remove the last item from an array of fruits using pop().
let  fruits=["Banana" , "Stwberry" , "Mango"];
fruits.pop();
console.log(fruits);

// 3. Add "Monday" to the beginning of a days array using unshift().
let days =["Tuesday" , "Wednesday" , "Thursday" , "Friday" , "Satarday" , "Sunday"];
days.unshift("Monday");
console.log(days);

// 4. Remove the first item from an array of colors using shift().
let colors=["red", "Blue" , "White" , "Black"];
colors.shift();
console.log(colors);

// 5. Use splice() to insert "Math" and "Science" at index 2 of a subjects array.

let subjects = ["Islamiate","Computer","Drawing","Urdu"];
subjects.splice(2,2,"Maths", "Science");
console.log(subjects);

// 6. Use splice() to remove 2 elements starting from index 1 of a cities array.
let cities= ["Quetta", "Gawadr" , "Lahore" , "Karachi"];
cities.splice(1,2);
console.log(cities);

// 7. Use slice() to get the first 3 items from a countries array.
let countries = ["Usa", "Canada","Pakistan","Israil" , "Turkey"];
let firstthree=countries.slice(0,3);
console.log(firstthree);

// 8. Convert the string "apple,banana,mango" into an array using split().
let string = "Apple,Banana,Mango";
console.log(string.split(","));

// 9. Join an array of characters ['J','S'] into a single string using join().

let char = ["J","S"];
let result = char.join("");
console.log(result);

// 10. Combine two arrays ['pen','pencil'] and ['eraser','sharpener'] using concat().
let arr1=['pen', 'pencil'];
let arr2=["eraser" , 'Sharpner'];
let Combine = arr1.concat(arr2);
console.log(Combine);

// 11. Sort an array of numbers [10, 5, 2, 8] using sort() (as strings).
let num=[10,5,2,8];
num.sort()
console.log(num);

// 12. Sort an array of names alphabetically using sort().
let name = ['Mohib','Uneeb' , 'Adam'];
name.sort()
console.log(name);

// 13. Reverse the order of an array of numbers using reverse().
let 


