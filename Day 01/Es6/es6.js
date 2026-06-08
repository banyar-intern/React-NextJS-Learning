function greet(name) {
  return `Hello ${name}`;
}

function add(a, b) {
  return a + b;
}
console.log(greet("Alice"));
console.log(add(5, 3));

const firstName = "John";
const age = 25;

const user = {
  name: "Alice",
  age: 22,
  city: "Yangon"
};

console.log(name);
console.log(age);


const ages = [12, 18, 25, 14, 30];

const adults = ages.filter(age => age >= 18);

console.log(adults);

const users = [
  { name: "Alice", age: 18 },
  { name: "Bob", age: 25 },
  { name: "Charlie", age: 30 }
];

const adult = users.filter(user => user.age >= 21);

console.log(adult);


const numbers = [1, 2, 3, 4, 5, 6];

const filtered = numbers.filter(num => num > 3);
const found = numbers.find(num => num > 3);

console.log(filtered);
console.log(found);

const posts = [
  { id: 1, title: "React", likes: 10 },
  { id: 2, title: "ES6", likes: 25 },
  { id: 3, title: "TypeScript", likes: 15 }
];

const post = posts.find(post => post.id === 2);

const popularPosts = posts.filter(post => post.likes > 10);

console.log(post);
console.log(popularPosts);

const nums = [1, 2, 3];

const newNumbers = [...nums, 4, 5];

console.log(newNumbers);