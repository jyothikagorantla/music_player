const songs = [

{
title:"Believer",
artist:"Imagine Dragons",
src:"music/song1.mp3",
image:"images/song1.jpg"
},

{
title:"Perfect",
artist:"Ed Sheeran",
src:"music/song2.mp3",
image:"images/song2.jpg"
},

{
title:"Shape of You",
artist:"Ed Sheeran",
src:"music/song3.mp3",
image:"images/song3.jpg"
}

];


let currentSong = 0;

const audio = new Audio();

const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");
const progress = document.getElementById("progress");
const duration = document.getElementById("duration");
const currentTime = document.getElementById("current-time");
const volume = document.getElementById("volume");
const playBtn = document.getElementById("play-btn");

loadSong(currentSong);


function loadSong(index){

audio.src = songs[index].src;

title.textContent = songs[index].title;

artist.textContent = songs[index].artist;

cover.src = songs[index].image;

highlightSong();

}


function playPause(){

if(audio.paused){

audio.play();
playBtn.textContent = "⏸";

}
else{

audio.pause();
playBtn.textContent = "▶";

}

}


function nextSong(){

currentSong++;

if(currentSong >= songs.length){

currentSong = 0;

}

loadSong(currentSong);

audio.play();

playBtn.textContent = "⏸";

}


function previousSong(){

currentSong--;

if(currentSong < 0){

currentSong = songs.length - 1;

}

loadSong(currentSong);

audio.play();

playBtn.textContent = "⏸";

}


function selectSong(index){

currentSong = index;

loadSong(currentSong);

audio.play();

playBtn.textContent = "⏸";

}


audio.addEventListener("loadedmetadata",()=>{

progress.max = audio.duration;

duration.textContent =
formatTime(audio.duration);

});


audio.addEventListener("timeupdate",()=>{

progress.value = audio.currentTime;

currentTime.textContent =
formatTime(audio.currentTime);

});


progress.addEventListener("input",()=>{

audio.currentTime = progress.value;

});


volume.addEventListener("input",()=>{

audio.volume = volume.value;

});


audio.addEventListener("ended",()=>{

nextSong();       // Autoplay

});


function formatTime(time){

let minutes = Math.floor(time / 60);

let seconds = Math.floor(time % 60);

if(seconds < 10){

seconds = "0" + seconds;

}

return minutes + ":" + seconds;

}


function highlightSong(){

let items = document.querySelectorAll("#playlist li");

items.forEach((item)=>{

item.classList.remove("active-song");

});

items[currentSong].classList.add("active-song");

}