/*define variable */
let titleday=document.getElementById('titleday');
let learn=document.getElementById('learned-today');
let problem=document.getElementById('problems');
let mistake=document.getElementById('mistakes');
let plan =document.getElementById('plan');
let container1=document.querySelector('.container');
let container2=document.querySelector('.container2');
let table =document.querySelector('table');
let deleteall=document.getElementById('deleteall');
let motivation=document.getElementById('motivation');
let saveday=document.getElementById('save');
let Previous =document.getElementById('Previous');
let mood='newday';
let tmpIndex;
let valuee;

/*date*/
let date=new Date();
let d =String(date.getDate()).padStart(2 ,'0');
let m =String(date.getMonth() + 1).padStart(2 ,'0');
let y=date.getFullYear();
let dateh=document.getElementById('date');
dateh.innerHTML= `${d} / ${m} / ${y} `;



/*stars*/
const stars = document.querySelectorAll(".fa-solid");
stars.forEach(star => {
  star.addEventListener("click", function() {
     valuee = this.getAttribute("data-value");

    // امسح التلوين القديم
    stars.forEach(s => s.classList.remove("active"));

    // لوّن النجوم من 1 إلى الرقم
    for (let i = 1; i <= valuee; i++) {
      const starToColor = document.querySelector(`.fa-solid[data-value="${i}"]`);
      starToColor.classList.add("active");
    }
  });
});


/*clear data*/ 
function cleard(){
  let text=document.querySelectorAll("textarea");
  let title=document.getElementById('titleday');
  title.value='';
  text.forEach(t => {
     t.value='';
  })
   stars.forEach(s => s.classList.remove("active"));

}



/*save*/
let datad;
let lastId = localStorage.lastId ? parseInt(localStorage.lastId) : 0;
if (localStorage.day != null){
    datad = JSON.parse(localStorage.day);
}else{
    datad=[];
}
showdata();



saveday.onclick=function(){
  if(mood=='newday'){
    document.querySelector("textarea").disabled = false;
    lastId++;
  let newday={
      id: lastId,
    titleday : titleday.value.toLowerCase(),
    learn : learn.value.toLowerCase(),
    problem : problem.value.toLowerCase(),
    mistake : mistake.value.toLowerCase(),
    plan : plan.value.toLowerCase(),
    date : dateh.innerHTML,
   rating :valuee,
  }
   
  if (titleday.value != ''){
    datad.push(newday);
    localStorage.day = JSON.stringify(datad);
    cleard();
    displaysave();
     scroll({
    top:0,
    behavior:'smooth'
 })
  localStorage.lastId = lastId;
 showdata();
  }else{
    alert("😊 Please enter a title before saving your day!");
  }

  }else if (mood=='update'){
    titleday.value=datad[tmpIndex].titleday= titleday.value
   datad[tmpIndex].learn=learn.value
   datad[tmpIndex].problem=problem.value
   datad[tmpIndex].mistake=mistake.value
   datad[tmpIndex].plan=plan.value
   datad[tmpIndex].date=dateh.innerHTML
  datad[tmpIndex].rating = valuee || datad[tmpIndex].rating;
    localStorage.day = JSON.stringify(datad);
cleard();
showdata();
mood = 'newday';  
saveday.innerHTML='Save Day';
Previous.innerHTML='View Previous';
displayupdate();
 scroll({
    top:0,
    behavior:'smooth'
 })
}else if (mood=='view'){ 
  mood = 'update';
  saveday.innerHTML = 'Update';
  Previous.innerHTML = 'Cancel ';
  titleday.disabled = false;
  learn.disabled = false;
  problem.disabled = false;
 mistake.disabled = false;
plan.disabled = false;
document.querySelector('.stars').style.pointerEvents = 'auto';
}

  }
  


/*display card save*/

function displaysave(){
  let cardsave=document.getElementById('savecard');
  cardsave.style.display='flex';
  cardsave.classList.add('fade-in');
  cardsave.classList.remove('fade-out');
  container1.classList.add('blurred');

  setTimeout(function(){
      cardsave.classList.add('fade-out');
        cardsave.classList.remove('fade-in');
        setTimeout(function() {
          cardsave.style.display='none';
          container1.classList.remove('blurred');
        },1000);
  },3000);
}


function displayupdate(){
  let cardupdate=document.getElementById('updatecard');
  cardupdate.style.display='flex';
  cardupdate.classList.add('fade-in');
 cardupdate.classList.remove('fade-out');
  container1.classList.add('blurred');

  setTimeout(function(){
      cardupdate.classList.add('fade-out');
       cardupdate.classList.remove('fade-in');
        setTimeout(function() {
         cardupdate.style.display='none';
          container1.classList.remove('blurred');
        },1000);
  },3000);
}


function newdate(){
  container1.style.display='block';
  container2.style.display='none';
  motivation.style.display='block';
  cleard();
}

/*showdata*/
 function showdata(){
  let tableaf;
  tableaf='';
  tableaf=`
   <caption>📋 Previous Days</caption>
  `

for(let i=0;i<datad.length ;i++){
  tableaf+=`
   <tr>
                    <td id="titlecell" onclick='viewdate(${datad[i].id})' >${datad[i].titleday}</td>
                    <td> <div class="cell">
                         <button id="update"  data-id="${datad[i].id}" onclick='updateday(${datad[i].id})'>Modify</button> 
                         <button id="delete"  data-id="${datad[i].id}" onclick='deleteoneday(${datad[i].id})'>Delete</button>

                    </div>
                       </td>
                    
                </tr>
  `

}
table.innerHTML=tableaf;
let buttons=document.querySelector('.buttons');

if(datad.length>0){
  
  buttons.innerHTML=`
   <input type="text" placeholder="🔎 search by title" id="search">
    <button id="newdate"> New date</button>
   <button onclick='deleteallday()' id="deleteall"> Delete all</button>
  `  
}else{
  buttons.innerHTML=`
 <input type="text" placeholder="🔎 search by title" id="search" >
    <button id="newdate"> New date</button>

  `
  table.innerHTML=`
  <p class="empty">✨ No days saved yet — click the "New Date" button above to start your journey! 📖</p>

  `
}
let  btnNewDate= document.getElementById('newdate');


  btnNewDate.onclick = newdate;

 let searchday=document.getElementById('search');

  if(searchday){
    searchday.addEventListener('input', function(){
      searchTable(this.value);
    });
  }
}

function deleteallday (){
localStorage.removeItem("day");
datad = [];  
showdata(); 
}

function deleteoneday(id){
  datad = datad.filter(day => day.id !== id);
  localStorage.day = JSON.stringify(datad);
  showdata();
}

/*search*/
function searchTable(value){
  let result =datad.filter(day=>
day.titleday.includes(value.toLowerCase())
   )
/*لو المستخدم مسح البحث نعرض له كل القاىمة */
   if (value.trim()===''){
    result=datad;
   }
   let tablehtml='';
   tablehtml=`
    <caption>📋 Previous Days</caption> 
   `
   result.forEach((day,i) => {
    tablehtml +=`
   <tr>
    <td id="titlecell">${day.titleday}</td>
                    <td> <div class="cell">
                         <button id="update"  data-id="${day.id}" onclick='updateday(${day.id})' >Modify✏️</button> 
                         <button id="delete"  data-id="${day.id}" onclick='deleteoneday(${day.id})'>Delete</button>

                    </div>
                       </td>
   </tr>
   `;

   })
   if (result.length ===0){
    tablehtml=`
    <p>❌ No results found</p>
    `
   }
   table.innerHTML = tablehtml;
}

/*view previous*/
  Previous.onclick= function (){
    container1.style.display='none';
    container2.style.display='block';
    motivation.style.display='none';
    saveday.innerHTML='Save Day';
    Previous.innerHTML='View Previous'
    if(mood=='view'){
      titleday.disabled = false;
      learn.disabled = false;
      problem.disabled = false;
      mistake.disabled = false;
      plan.disabled = false;
      document.querySelector('.stars').style.pointerEvents = 'auto';
    }
    mood='newday';
    showdata();
  } 


/*update*/
function updateday(id){
  newdate();
  mood='update';
  for(let i=0 ;i<datad.length ;i++){
    if (datad[i].id ==id){
       tmpIndex=i ;
       break;
    }
  }
  if (mood=='update'){
    saveday.innerHTML='Update';
    Previous.innerHTML='Cancel '
  }
   titleday.value=datad[tmpIndex].titleday;
   learn.value=datad[tmpIndex].learn;
   problem.value=datad[tmpIndex].problem;
   mistake.value=datad[tmpIndex].mistake;
   plan.value=datad[tmpIndex].plan ;
   dateh.innerHTML=datad[tmpIndex].date;
   valuee=datad[tmpIndex].rating ;
    stars.forEach(s => s.classList.remove("active"));  
for (let i = 1; i <= valuee; i++) {
   const starToColor = document.querySelector(`.fa-solid[data-value="${i}"]`);
   starToColor.classList.add("active");  }
}



/*view day */
function viewdate(id){
  mood='view';
    newdate();
    for(let i=0 ;i<datad.length ;i++){
      if (datad[i].id ==id){
       tmpIndex=i;
       break;
    }
    }
    saveday.innerHTML='Modify ✏️';
    Previous.innerHTML='View Previous';

   titleday.value=datad[tmpIndex].titleday;
   learn.value=datad[tmpIndex].learn;
   problem.value=datad[tmpIndex].problem;
   mistake.value=datad[tmpIndex].mistake;
   plan.value=datad[tmpIndex].plan ;
   dateh.innerHTML=datad[tmpIndex].date;
   valuee=datad[tmpIndex].rating ;
  stars.forEach(s => s.classList.remove("active"));  
  for (let i = 1; i <= valuee; i++) {
   const starToColor = document.querySelector(`.fa-solid[data-value="${i}"]`);
   starToColor.classList.add("active"); 
   }
   titleday.disabled = true;
   learn.disabled = true;
   problem.disabled = true;
   mistake.disabled = true;
  plan.disabled = true;
  document.querySelector('.stars').style.pointerEvents = 'none';
  
}
localStorage.removeItem("lastId");
