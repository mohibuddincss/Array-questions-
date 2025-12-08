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
let numbers = [1,2,3,4,5];
numbers.reverse();
console.log(numbers);


// 14. Use indexOf() to find the index of "Blue" in a colors array.
let color = ["black" , "white" , "red" , "mahroon"];
let index = color.indexOf("mahroon");
console.log(index);

// 15. Add three new items to an empty array using push().

let item = [];
item.push(1, 2, 3);
console.log(item);

// 16. Remove the middle item from an array of 5 numbers using splice().
let items = ["item-1" , "item-2" , "item-3" , "item-4" , "item-5"];
items.splice(2,1);
console.log(items);

// 17. Create a string "HTML CSS JavaScript" and convert it to an array using split().
let str = "HTML CSS JavaScript";
let arr = str.split(" ");
console.log(arr);

// 18. Create an array ['a', 'b', 'c'], reverse it, then join it with - in between.
let array = ['a' , 'b' , 'c'];
let reslt = array.reverse().join('-');
console.log(reslt);

// 19. Check if "Karachi" exists in an array using indexOf() and show its index.
var cityNo = ["Quetta" , "Lahore" , "Karachi", "Islamabad"];
let rslt=cityNo.indexOf("Karachi");
console.log(rslt);

// 20. Concatenate two arrays of even and odd numbers using concat() and then reverse them.
let arr_1 = [1,2,3];
let arr_2 = [4,5,6,7];
let combine = arr_1.concat(arr_2).reverse();
console.log(combine);
 

