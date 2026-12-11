
function circleArea(r) {
  return Math.PI * (r ** 2);
}

console.log(circleArea(1));  
console.log(circleArea(5));  
console.log(circleArea(10)); 


function max3(a, b, c){
   let max = a;

  if (b > max) {
    max = b;
  }

  if (c > max) {
    max = c;
  }

  return max;
}
console.log(max3(10, 5, 8));   
console.log(max3(-3, -1, -7));
console.log(max3(4, 15, 15)); 


function ageGroup(age) {
  if (age < 12) {
    return 'Ребёнок';
  } else if (age <= 17) {
    return 'Подросток';
  } else {
    return 'Взрослый';
  }
}

console.log(ageGroup(8));
console.log(ageGroup(22));
console.log(ageGroup(18));
console.log(ageGroup(2));
