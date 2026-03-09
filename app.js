import people from './data.js'




const container = document.querySelector(".container");
let users = [...people]
class Person{
    constructor(name,surname,age,id){
        this.id = id; 
        this.name = name;
        this.surname = surname;
        this.age = age;
    }
    
    render(){
        const block = document.createElement("div");
        block.className = "userBlock";
        block.id = this.id
        const h3 = document.createElement("h3");
        const p = document.createElement("p");
         h3.innerText = this.name + " " + this.surname;
             p.innerText  = this.age;
         const deleteButton = document.createElement("button");
         deleteButton.className = "deleteButton";
         deleteButton.innerText = "Delete"
         const likeButton = document.createElement("button");
         likeButton.className = "likeButton";
         likeButton.innerText = "Like ❤"
         const addUser = document.createElement("button");
         addUser.className = "addUser";
         addUser.innerHTML = 'Add User <i class="fa-solid fa-user-plus"></i>'
     deleteButton.addEventListener("click", ()=>{
      users = users.filter(item => item.id !== this.id);
      
      userRenders()

    });
     addUser.addEventListener("click", ()=>{
     addUsers()
      
      userRenders()
    });
     likeButton.addEventListener("click", ()=>{
    likeButton.innerText = " ❤";
    setTimeout(()=>{
likeButton.innerText = "Liked";
likeButton.classList.add("likedBtn")
    },3000)
    });

     
         block.append(h3,p,deleteButton, likeButton,addUser)
         return block
    };
}

function userRenders(){
     container.innerHTML = ""
users.forEach((item)=>{
    let user = new Person(
        item.name,
        item.surname,
        item.age,
        item.id
    ) 

  container.append(user.render())
})
}

userRenders()

function addUsers() {
 const obj = {
    name: prompt("Name"),
    surname: prompt("Surname"),
    age: prompt("age"),
    id: Date.now()
 }
 users.push(obj)
}