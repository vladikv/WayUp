// Задание 1
console.log("Task 1");
for(let i=10;i<=50;i++)
{
    if(i%2==0)
    {
        console.log(i);
    }
}

// Задание 2
console.log("Task 2");
const aboutMe = {
    Name: 'Vlad',
    surname: 'Vasyliv',
    age: 14,
    pet: false
};
console.log(aboutMe);

// Задание 3
console.log("Task 3");
const arr = [
    'я в Симбирск,',
    'в трактире.',
    'с утра',
    'В ту же ночь',
    'Я остановился',
    'для закупки', 
    'что и было поручено Савельичу.',
    'приехал,',
    'где должен был',
    'нужных вещей',
    'отправился по лавкам',
    'пробыть сутки',
    'Савельич'
]
let result = (arr[3]+arr[7]+arr[0]+arr[8]+arr[11]+arr[5]+arr[9]+arr[6]+arr[4]+arr[1]+arr[12]+arr[2]+arr[10]);
console.log(result);

// Задание 4
console.log("Task 4");
let Name = 'Vlad';
let Surname = 'Vasyliv';
function fullname(firstName,lastName){
    const fullName = `${firstName} ${lastName}`;
    console.log(fullName);
}
fullname(Name,Surname);

// Задание 5
console.log("Task 5");
let a=21, b=67;
while(a<=b){
    if(a%2!=0){
        console.log(a);
    }
    a++;
}
