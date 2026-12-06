
function showPage(id){
 document.querySelectorAll('.page').forEach(page=>{
  page.classList.remove('active');
 });
 document.getElementById(id).classList.add('active');
 window.scrollTo({top:0,behavior:'smooth'});
}

const questions=[
{
 q:"Madam Ji, what makes a day beautiful?",
 a:["A little happiness 🌸","A peaceful mind 🦋","A lovely smile 💗"],
 c:"And your smile can make an ordinary moment special! ❤️"
},
{
 q:"Which flower suits Bella?",
 a:["Rose 🌹","Tulip 🌷","All flowers 💐"],
 c:"All flowers are beautiful, but none needs to compete with your own charm!"
},
{
 q:"What's your superpower?",
 a:["Making people smile ✨","Being yourself 🎀","Being mysterious 🦋"],
 c:"Whatever your answer, being yourself is already wonderful."
},
{
 q:"Madam Ji, choose your royal title!",
 a:["Queen 👑","Princess 🎀","Boss Lady 😎"],
 c:"Your Majesty, your kingdom needs unlimited happiness!"
},
{
 q:"What deserves more attention?",
 a:["Respect ❤️","Honesty 🤝","Both! 🌸"],
 c:"Exactly! You deserve both, always."
},
{
 q:"Choose a perfect little gift!",
 a:["Flowers 💐","A teddy bear 🧸","A handwritten letter 💌"],
 c:"A gift is lovely, but the thought behind it matters more."
},
{
 q:"What's more beautiful than a smile?",
 a:["Kindness 🌷","A good heart 💗","A peaceful soul 🦋"],
 c:"All three together make someone truly special."
},
{
 q:"What should always be respected?",
 a:["Personal space 🕊️","Every NO 💯","Someone's feelings ❤️"],
 c:"Correct! Your choices and boundaries always matter."
},
{
 q:"One word for Madam Ji?",
 a:["Amazing ✨","Adorable 🎀","Unforgettable 🌹"],
 c:"Honestly, all three are pretty good descriptions!"
},
{
 q:"Choose your happiness!",
 a:["Coffee and peace ☕","Flowers and sunshine 🌸","A day full of laughter 😂"],
 c:"Whatever makes you happy, I hope you get plenty of it."
},
{
 q:"What's the best kind of friendship?",
 a:["Honest 🤝","Funny 😂","Respectful ❤️"],
 c:"The best connections have honesty, laughter and respect."
},
{
 q:"One final question, Bella...",
 a:["Keep smiling 🌷","Stay happy 💗","Be yourself forever 🦋"],
 c:"That's my favourite answer. Keep shining, Madam Ji! 💗"
}
];

let index=0;
let answered=false;

function loadQuestion(){
 const item=questions[index];
 document.getElementById('counter').textContent=
 `QUESTION ${index+1} / ${questions.length}`;
 document.getElementById('question').textContent=item.q;
 document.getElementById('feedback').textContent='';
 document.getElementById('nextQuestion').hidden=true;
 document.getElementById('nextQuestion').textContent=
 index===questions.length-1?'See Your Compliments 💐':'Next Question →';

 const area=document.getElementById('answers');
 area.innerHTML='';
 answered=false;

 item.a.forEach(answer=>{
  const button=document.createElement('button');
  button.textContent=answer;
  button.onclick=()=>{
   if(answered)return;
   answered=true;
   area.querySelectorAll('button').forEach(b=>b.disabled=true);
   document.getElementById('feedback').textContent=item.c;
   document.getElementById('nextQuestion').hidden=false;
  };
  area.appendChild(button);
 });
}

function nextQuestion(){
 if(index<questions.length-1){
  index++;
  loadQuestion();
 }else{
  showPage('compliments');
 }
}

const decorations=['💗','🌸','✨','💕','🎈'];
for(let i=0;i<24;i++){
 const el=document.createElement('div');
 el.className='heart';
 el.textContent=decorations[i%decorations.length];
 el.style.left=Math.random()*100+'%';
 el.style.fontSize=(15+Math.random()*22)+'px';
 el.style.animationDuration=(8+Math.random()*13)+'s';
 el.style.animationDelay=(-Math.random()*15)+'s';
 document.getElementById('hearts').appendChild(el);
}

loadQuestion();
