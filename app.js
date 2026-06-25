let sub_btn=document.querySelector("#submit");
let form=document.querySelector("form");
let nam=document.querySelector("#name");
let text=document.querySelector("textarea");
let s1=document.querySelector("#s1");
let s2=document.querySelector("#s2");
let s3=document.querySelector("#s3");
let s4=document.querySelector("#s4");
let s5=document.querySelector("#s5");
let dis=document.querySelector(".display");
let rating=0;
s1.onclick=()=>rating=1;
s2.onclick=()=>rating=2;
s3.onclick=()=>rating=3;
s4.onclick=()=>rating=4;
s5.onclick=()=>rating=5;

let userData=[]
form.addEventListener("submit",(event1)=>{
    event1.preventDefault();
    let data={
        "u_name":nam.value,
        "feedBack":text.value,
        "rating":rating
    };
    userData.push(data);
    create();
    form.reset(); 
    rating=0; 
})

let edit=(index)=>{
    let ans=prompt("enter the text:");
    if(ans !== null){ 
        userData[index].feedBack = ans;
    }
    create();
}

let del=(index)=>{
    userData.splice(index,1);
    create();
}

let create=()=>{
    dis.innerHTML="";
    userData.forEach((elem,index)=>{
        dis.innerHTML+=`<div class="review_card">
                <h3>User :${elem.u_name}</h3>
                <div class="icon">
                    <p>${elem.rating}</p>
                    <i class="fa-solid fa-star" class="card_star"></i>
                </div>
                <div class="btn_container">
                    <button id="Edit" onclick="edit(${index})">Edit</button>
                    <button id="del" onclick="del(${index})">Delete</button>
                </div>
                <p>Feedback: ${elem.feedBack}</p>
            </div>`
    });
}




