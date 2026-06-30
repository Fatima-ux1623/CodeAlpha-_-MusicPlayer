// ===============================
// SONG LIST
// ===============================

const songs = [
{
    title: "Night Drive",
    artist: "Cyber Beats",
    src: "music/song1.mp3",
    cover: "images/cover1.jpg"
},
{
    title: "Neon Dreams",
    artist: "Synth Wave",
    src: "music/song2.mp3",
    cover: "images/cover2.jpg"
},
{
    title: "Digital Horizon",
    artist: "Future Bass",
    src: "music/song3.mp3",
    cover: "images/cover3.jpg"
}
];

// ===============================
// ELEMENTS
// ===============================

const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");

const playBtn = document.getElementById("play");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

const progress = document.getElementById("progress");
const current = document.getElementById("current");
const duration = document.getElementById("duration");

const volume = document.getElementById("volume");

const playlist = document.getElementById("playlist");

const shuffleBtn = document.getElementById("shuffle");
const repeatBtn = document.getElementById("repeat");

const disc = document.querySelector(".disc");
const equalizer = document.querySelector(".equalizer");

// ===============================

let currentSong = 0;
let isPlaying = false;

let shuffle = false;
let repeat = false;

// ===============================
// LOAD SONG
// ===============================

function loadSong(index){

audio.src = songs[index].src;

title.textContent = songs[index].title;

artist.textContent = songs[index].artist;

cover.src = songs[index].cover;

highlightSong();

}

loadSong(currentSong);

// ===============================
// PLAY
// ===============================

function playSong(){

audio.play();

isPlaying = true;

playBtn.innerHTML =
'<i class="fa-solid fa-pause"></i>';

disc.style.animationPlayState = "running";

equalizer.style.opacity = "1";

}

// ===============================
// PAUSE
// ===============================

function pauseSong(){

audio.pause();

isPlaying = false;

playBtn.innerHTML =
'<i class="fa-solid fa-play"></i>';

disc.style.animationPlayState = "paused";

equalizer.style.opacity = ".25";

}

// Start paused
disc.style.animationPlayState = "paused";
equalizer.style.opacity = ".25";

// ===============================

playBtn.onclick = () => {

if(isPlaying){

pauseSong();

}
else{

playSong();

}

};

// ===============================
// NEXT
// ===============================

function nextSong(){

if(shuffle){

currentSong = Math.floor(Math.random()*songs.length);

}
else{

currentSong++;

if(currentSong >= songs.length){

currentSong = 0;

}

}

loadSong(currentSong);

playSong();

}

nextBtn.onclick = nextSong;

// ===============================
// PREVIOUS
// ===============================

function prevSong(){

currentSong--;

if(currentSong < 0){

currentSong = songs.length-1;

}

loadSong(currentSong);

playSong();

}

prevBtn.onclick = prevSong;

// ===============================
// TIME UPDATE
// ===============================

audio.addEventListener("timeupdate",()=>{

progress.max = audio.duration;

progress.value = audio.currentTime;

current.textContent = formatTime(audio.currentTime);

duration.textContent = formatTime(audio.duration);

});

// ===============================
// SEEK
// ===============================

progress.addEventListener("input",()=>{

audio.currentTime = progress.value;

});

// ===============================
// VOLUME
// ===============================

volume.addEventListener("input",()=>{

audio.volume = volume.value;

});

// ===============================
// FORMAT TIME
// ===============================

function formatTime(time){

if(isNaN(time)) return "0:00";

let min = Math.floor(time/60);

let sec = Math.floor(time%60);

if(sec<10) sec="0"+sec;

return min + ":" + sec;

}

// ===============================
// PLAYLIST
// ===============================

songs.forEach((song,index)=>{

const li = document.createElement("li");

li.innerHTML = `
<strong>${song.title}</strong><br>
<small>${song.artist}</small>
`;

li.onclick = ()=>{

currentSong = index;

loadSong(currentSong);

playSong();

};

playlist.appendChild(li);

});

// ===============================

function highlightSong(){

document.querySelectorAll("#playlist li")
.forEach((item,index)=>{

item.classList.toggle("active",index===currentSong);

});

}

// ===============================
// AUTOPLAY
// ===============================

audio.addEventListener("ended",()=>{

if(repeat){

playSong();

}
else{

nextSong();

}

});

// ===============================
// SHUFFLE
// ===============================

shuffleBtn.onclick = ()=>{

shuffle = !shuffle;

shuffleBtn.style.color =
shuffle ? "#ff00ff" : "#00f5ff";

};

// ===============================
// REPEAT
// ===============================

repeatBtn.onclick = ()=>{

repeat = !repeat;

repeatBtn.style.color =
repeat ? "#ff00ff" : "#00f5ff";

};

// ===============================
// KEYBOARD SHORTCUTS
// ===============================

document.addEventListener("keydown",(e)=>{

if(e.code==="Space"){

e.preventDefault();

playBtn.click();

}

if(e.code==="ArrowRight"){

nextSong();

}

if(e.code==="ArrowLeft"){

prevSong();

}

});