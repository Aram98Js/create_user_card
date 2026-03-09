class Animal {
//     constructor(name,age){
//         if (this.constructor.name === "Animal") {
//             throw new Error("this is fucking abstraction")
//         }
//         this.name = name;
//         this.age = age
//     }
//     makeVoice(){
//         return this.voice
//     }
// }


// class Dog extends Animal{
// constructor(name,age){
// super(name,age)
// this.voice = "Wof"
// }
// }


// class Cat extends Animal{
// constructor(name,age){
// super(name,age)
// this.voice = "Meow"
// }
// }



import people from './data.js'


class Users {
constructor(name,surname,age,imgUrl){
    this.name = name,
    this.surname = surname,
    this.age = age;
    this.imgUrl = imgUrl
}
fullInfo(){
    return `Name: ${this.name} 
    Surname: ${this.surname} 
    Age: ${this.age}`;
  }
  getImage(){
    return this.imgUrl;
  }
}

people.forEach((item)=>{
    const user = new Users(item.name,item.surname,item.age,"https://compote.slate.com/images/b4acd613-b4b0-42bd-bdfe-89fc55985608.jpeg?crop=4778%2C3185%2Cx258%2Cy703");
    const block = document.createElement("div");
    const h3 = document.createElement("h3");
    h3.innerText = user.fullInfo();
   const imgTag = document.createElement("img");
   imgTag.src = user.getImage()
    block.className = "userBlock";
    block.append(h3,imgTag)
    document.body.append(block);

})



