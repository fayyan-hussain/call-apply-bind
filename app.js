let product1 = {
 name :"SMT BAHADURABAD",
 student : 1200 ,
 area : "1000 sq.m",
 }

  let product2 = {
 name :"SMT MEHMOODABAD",
 student : 1500 ,
 area : "1200 sq.m",
 }

 let product3 = {
 name :"SMT GULSHAN",
 student : 2500 ,
 area : "2000 sq.m",
 }


 function data (...data){
console.log(data);
console.log(this.name);
console.log(this.student);
console.log(this.area);        
}


data.call(product1, "name", "student", "area")
data.apply(product2, ["name", "student", "area"])
let bindReturn = data.bind(product3, ["name", "student", "area"])
console.log(bindReturn());


//1.    call & apply result the same out output but syntax are little bit differ,
//      in apply there is an array 

//2.    apply & bind syntax are same but bind donot return anything, for this 
//      reason we create a variable which is equal to bind syntax than call that
//      variabla so that we get the output of bind 



// _______________________________________________________________

const user = {
  name: "Hasan"
};
function greet(city) {
  console.log(this.name, city);
}
greet.call("user", "Karachi");

// functionName.call(thisValue, arg1, arg2,... );

// this = user;
// city = "Karachi";

// console.log(this.name, city);

// _______________________________________________________________

const user2 = {
name:"Ali"
};
function sayHello(country){
console.log(this.name, country);
}

const result = sayHello.bind(user2);

result("Pakistan");

// _______________________________________________________________

const client = {
name: "Hasan",
skills: ["HTML", "CSS"]
};

const copy = {
...client
};

copy.skills.push("JavaScript");

console.log(client.skills);
console.log(copy.skills);


// it is Shallow Copy & why its happen because
// Spread operator (...) only copy the top-level properties.
// name (String) → Primitive , thats why its copy seperated.
// skills (Array) → Reference type ,  thats why its copy its reference.


// How to solove through deep copy
const client2 = {
  name: "Hasan",
  skills: ["HTML", "CSS"]
};

const copy2 = structuredClone(client2);

copy2.skills.push("JavaScript");

console.log(client2.skills);
console.log(copy2.skills);

// now user.skills & copy.skills are different arrays.

const copy3 = {
  ...client2,
  skills: [...client2.skills]
};

// now it is Deep Copy effect in this case, because skills also become new array.


