// ==========================================
// DOM
// ==========================================

const fileInput = document.getElementById("fileInput");

const browseBtn = document.getElementById("browseBtn");

const dropArea = document.getElementById("dropArea");

const previewImage = document.getElementById("previewImage");

const fileInfo = document.getElementById("fileInfo");

const analyzeBtn = document.getElementById("analyzeBtn");

const predictionContainer =
document.getElementById("predictionContainer");

const status =
document.getElementById("status");

const count =
document.getElementById("count");

const time =
document.getElementById("time");

const themeToggle =
document.getElementById("themeToggle");
// ==========================================
// THEME
// ==========================================

const savedTheme = localStorage.getItem("theme");

if(savedTheme==="dark"){

document.body.classList.add("dark");

themeToggle.textContent="☀";

}

themeToggle.onclick=()=>{

document.body.classList.toggle("dark");

const dark=document.body.classList.contains("dark");

themeToggle.textContent=dark?"☀":"🌙";

localStorage.setItem(

"theme",

dark?"dark":"light"

);

};
browseBtn.onclick=()=>{

fileInput.click();

};
fileInput.onchange=()=>{

const file=fileInput.files[0];

if(!file)return;

previewImage.src=

URL.createObjectURL(file);

previewImage.style.display="block";

fileInfo.innerHTML=`

<strong>${file.name}</strong>

<br>

${(file.size/1024).toFixed(1)} KB

`;

};
dropArea.addEventListener(

"dragover",

e=>{

e.preventDefault();

dropArea.classList.add("drag");

}

);

dropArea.addEventListener(

"dragleave",

()=>{

dropArea.classList.remove("drag");

}

);

dropArea.addEventListener(

"drop",

e=>{

e.preventDefault();

dropArea.classList.remove("drag");

fileInput.files=e.dataTransfer.files;

fileInput.onchange();

}

);
function showLoading(){

predictionContainer.innerHTML=`

<div class="loading">

<div class="loader"></div>

<h2>

Analyzing Chest X-ray

</h2>

<p>

DenseNet121 is detecting diseases...

</p>

</div>

`;

}
async function analyze(){

const file=fileInput.files[0];

if(!file){

alert("Upload an image.");

return;

}

showLoading();

const formData=

new FormData();

formData.append(

"file",

file

);

const response=

await fetch(

`${API_URL}/predict`,

{

method:"POST",

body:formData

}

);

const result=

await response.json();

renderPrediction(result);

}
analyzeBtn.onclick=analyze;

function renderPrediction(result){

saveHistory(result);

predictionContainer.innerHTML="";

const diseases=

result.predictions;

status.innerHTML=

diseases.length?

"🔴 Abnormal":

"🟢 Normal";

count.innerHTML=

diseases.length;

time.innerHTML=

result.performance

.inference_time_ms+" ms";
diseases.forEach(

d=>{

predictionContainer.innerHTML+=`

<div class="disease-card">

<div class="disease-header">

<h3>

${d.disease}

</h3>

<span>

${d.confidence}%

</span>

</div>

<div class="progress">

<div

class="progress-fill"

style="width:${d.confidence}%"

>

</div>

</div>

</div>

`;

}

);
}
function saveHistory(result){

const history=

JSON.parse(

localStorage.getItem(

"history"

)

||"[]"

);

history.unshift({

time:new Date()

.toLocaleString(),

result

});

localStorage.setItem(

"history",

JSON.stringify(

history.slice(0,10)

)

);

}