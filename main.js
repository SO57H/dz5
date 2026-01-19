
let user = {

}

for(let i = 1; i <= 10; i++){
let names = prompt('введите имя')
let age = +prompt('введите возраст')
user[i] = {

names,
age
}


}
for(let key in user){             
        console.log(`пользователь: ${key} 
            ваше имя: ${user[key].names}
           ваш возраст: ${  user[key].age}`);   

 }

    console.log(user);


 









