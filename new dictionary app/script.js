const input = document.querySelector("#wordInput");
const button = document.querySelector("#searchBtn");
const result = document.querySelector("#result");

button.addEventListener("click", searchWord);

input.addEventListener("keypress", e => {

if(e.key==="Enter"){

searchWord();

}

});

async function searchWord(){

const word=input.value.trim();

if(word===""){

result.innerHTML="<p>Please enter a word.</p>";

return;

}

result.innerHTML='<div class="loader"></div>';

try{

const response=await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);

const data=await response.json();

if(data.title){

result.innerHTML="<p>Word not found.</p>";

return;

}

const item=data[0];

const meaning=item.meanings[0];

const definition=meaning.definitions[0];

const audio=item.phonetics.find(a=>a.audio)?.audio;

const synonyms=meaning.synonyms.slice(0,6);

result.innerHTML=`

<div class="word">

<h2>${item.word}</h2>

${
audio?

`<button class="audio" onclick="playAudio('${audio}')">

<i class="fa-solid fa-volume-high"></i>

</button>`

:""

}

</div>

<div class="details">

<span>${meaning.partOfSpeech}</span>

<span>${item.phonetic || ""}</span>

</div>

<div class="meaning">

${definition.definition}

</div>

<div class="example">

${definition.example || "No example available."}

</div>

${
synonyms.length ?

`<div class="synonyms">

${synonyms.map(word=>`<span>${word}</span>`).join("")}

</div>`

:""

}

`;

}

catch{

result.innerHTML="<p>Something went wrong.</p>";

}

}

function playAudio(url){

new Audio(url).play();

}