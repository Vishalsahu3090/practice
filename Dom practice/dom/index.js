// const para = document.getElementsByClassName("p1");
// para[0].innerHTML="<h2>changed by document.getElementsByClassName()</h2>";
// console.log(para)
// for(let items of para){
//     items.innerHTML="changed by document.getElementsByClassName()";
// }

// const heading = document.getElementById("heading");
// heading.innerText="Heading change by getElementById()"

// const tagName = document.getElementsByTagName('p');
// console.log(tagName)

// const queryselectorAll=document.querySelectorAll('p');
// queryselectorAll[0].innerHTML='changed by queryselectorall';

// const heading = document.getElementById("heading");
// heading.style.color ='red';
// heading.addEventListener("mouseover",(e)=>{
//     e.target.style.color='green';
// })

// const btn = document.querySelector('button');
// btn.addEventListener('click',(e)=>{
//     // alert("Button is Clicked")
//     console.log(e.target);
// })

// const show = document.getElementById('show');
// const input = document.getElementById("input");
// input.addEventListener("input",(e)=>{
// show.innerText = "Typing... " + e.target.value;
// })

// const input = document.getElementById("input").addEventListener("onChange", (e) => {
//   show.innertext="Final value after blur:" + e.target.value;
// });

const insert=document.createElement('h2');
insert.textContent='heading created';
document.body.appendChild(insert);
