const songs = [
    {
        name: "Bad Vibes",
        singer: "Arya Starr",
        img: "resources/bad vbes.webp",
        audio: "resources/bad-vibes.m4a"
    },
    {
        name: "Burning",
        singer: "Tems",
        img: "resources/burning.webp",
        audio: "resources/burning.m4a"
    },
        {
        name: "Commas",
        singer: "Arya Starr",
        img: "resources/commas.webp",
        audio: "resources/commas.m4a"
    },
        {
        name: "One Of These",
        singer: "Ella Mai",
        img: "resources/ella mai.webp",
        audio: "resources/one_of_these.m4a"
    },,
        {
        name: "Likor",
        singer: "Kidi ft. Stonebwoy",
        img: "resources/download.webp",
        audio: "resources/likor.m4a"
    }

];

let title = document.getElementById("title");
let artist = document.getElementById("artist");
let cover = document.getElementById("cover");
let totalDurationElement = document.getElementById("total-duration");
let song = document.getElementById("audio-element");
let playPauseBtn = document.getElementById("play-pause"); 
let currentTimeElement = document.getElementById("current-time");
let pauseControl = document.querySelector(".play");
let progressBar = document.querySelector(".progress");
let progressContainer = document.querySelector(".progress-bar-container");
let playNextBtn=document.getElementById("forward");
let playPreviousBtn=document.getElementById("reverse");

let currentSongIndex;

function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    
    let minutes = Math.floor(seconds / 60);
    let secs = Math.floor(seconds % 60);
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
}


function updateProgress() {
    if (song.duration) {
   
        const progressPercent = (song.currentTime / song.duration) * 100;
        progressBar.style.width = `${progressPercent}%`;
        
 
        currentTimeElement.textContent = formatTime(song.currentTime);
    }
}


function setProgress(e) {
    if (song.duration) {
        const width = this.clientWidth;
        const clickX = e.offsetX;
        const duration = song.duration;
        
        song.currentTime = (clickX / width) * duration;
    }
}


function togglePlayPause() {
    if (song.paused) {
        song.play().catch(error => {
            console.error("Playback failed:", error);
  
        });
        pauseControl.src = "resources/Stop_and_play_fill_reverse.svg";
    } else {
        song.pause();
        pauseControl.src = "resources/Play_fill.svg";
    }
}
function playNext() {
currentSongIndex=(currentSongIndex+1)%songs.length;
title.innerText = songs[currentSongIndex].name;
artist.innerText = songs[currentSongIndex].singer;
cover.src = songs[currentSongIndex].img;
song.src = songs[currentSongIndex].audio;
song.play();
pauseControl.src = "resources/Stop_and_play_fill_reverse.svg";
}
function playPrevious() {
currentSongIndex=(currentSongIndex-1+songs.length)%songs.length;
title.innerText = songs[currentSongIndex].name;
artist.innerText = songs[currentSongIndex].singer;      
cover.src = songs[currentSongIndex].img;
song.src = songs[currentSongIndex].audio;
song.play();
pauseControl.src = "resources/Stop_and_play_fill_reverse.svg";
}

document.addEventListener("DOMContentLoaded", function() {

    currentSongIndex = 0;
    title.innerText = songs[currentSongIndex].name;
    artist.innerText = songs[currentSongIndex].singer;
    cover.src = songs[currentSongIndex].img;
    song.src = songs[currentSongIndex].audio;
    pauseControl.src = "resources/Play_fill.svg";
    

    song.addEventListener('loadedmetadata', function() {
        totalDurationElement.textContent = formatTime(song.duration);
    });
    
      song.addEventListener('timeupdate', updateProgress);

    progressContainer.addEventListener('click', setProgress);
 
    playPauseBtn.addEventListener('click', togglePlayPause);

    song.addEventListener('ended', function() {
        pauseControl.src = "resources/Play_fill.svg";
        progressBar.style.width = '0%';
        currentTimeElement.textContent = '0:00';
        song.currentTime = 0;
    });
    

});
playNextBtn.addEventListener('click',playNext);
playPreviousBtn.addEventListener('click',playPrevious);