/* LOGIN / LOGOUT */
function login(){
  const lang=document.getElementById("language").value;
  localStorage.setItem("lang",lang);
  window.location.href="home.html";
}

function logout(){
  window.location.href="index.html";
}

function goQuery(){
  location.href="#query";
}

/* CHATBOT */
function getAnswer(){
  const q=document.getElementById("question").value;
  const a=document.getElementById("answer");
  if(q===""){
    a.innerText="Please enter your farming question";
    return;
  }
  a.innerText="This issue may be due to pest attack or nutrient deficiency. (Demo AI Response)";
}

/* VOICE INPUT */
function startVoice(){
  if(!window.webkitSpeechRecognition){
    alert("Voice input not supported");
    return;
  }
  const rec=new webkitSpeechRecognition();
  rec.lang="en-IN";
  rec.onresult=e=>{
    document.getElementById("question").value=e.results[0][0].transcript;
  };
  rec.start();
}

/* LANGUAGE SYSTEM */
window.onload=()=>{
  const lang=localStorage.getItem("lang")||"en";
  const sel=document.getElementById("langSelect");
  if(sel){
    sel.value=lang;
    applyLanguage(lang);
  }
  loadMarket();
};

function changeLanguage(){
  const lang=document.getElementById("langSelect").value;
  localStorage.setItem("lang",lang);
  applyLanguage(lang);
}

function applyLanguage(lang){
  if(lang==="te"){
    title.innerText="ఏఐ రైతు సలహా వ్యవస్థ";
    subtitle.innerText="స్మార్ట్ వ్యవసాయ మార్గదర్శకం";
    navHome.innerText="హోమ్";
    navQuery.innerText="ప్రశ్న";
    navCrop.innerText="పంట";
    navWeather.innerText="వాతావరణం";
    navMarket.innerText="మార్కెట్";
    navProfile.innerText="ప్రొఫైల్";
    homeTitle.innerText="డాష్‌బోర్డ్";
    askBtn.innerText="ప్రశ్న అడగండి";
    queryTitle.innerText="రైతు ప్రశ్న";
    cropTitle.innerText="పంట సలహా";
    weatherTitle.innerText="వాతావరణ సలహా";
    marketTitle.innerText="మార్కెట్ ధరలు";
    profileTitle.innerText="రైతు ప్రొఫైల్";
  }
  if(lang==="hi"){
    title.innerText="एआई किसान सलाह प्रणाली";
    subtitle.innerText="स्मार्ट कृषि मार्गदर्शन";
    navHome.innerText="होम";
    navQuery.innerText="प्रश्न";
    navCrop.innerText="फसल";
    navWeather.innerText="मौसम";
    navMarket.innerText="बाज़ार";
    navProfile.innerText="प्रोफ़ाइल";
    homeTitle.innerText="डैशबोर्ड";
    askBtn.innerText="प्रश्न पूछें";
    queryTitle.innerText="किसान प्रश्न";
    cropTitle.innerText="फसल सलाह";
    weatherTitle.innerText="मौसम सलाह";
    marketTitle.innerText="बाज़ार मूल्य";
    profileTitle.innerText="किसान प्रोफ़ाइल";
  }
}

/* MARKET LOGIC */
let riceBagPrice=1500;

function loadMarket(){
  riceBagPrice=Math.floor(Math.random()*200)+1400;
  document.getElementById("ricePrice").innerText=riceBagPrice;
  calculatePrice();
}

function calculatePrice(){
  const bags=document.getElementById("bags").value;
  document.getElementById("totalPrice").innerText=riceBagPrice*bags;
}

function refreshMarket(){
  loadMarket();
}

/* FARMER PROFILE POPUP */
function toggleProfile(){
  const p=document.getElementById("profilePopup");
  p.style.display=(p.style.display==="block")?"none":"block";
}
