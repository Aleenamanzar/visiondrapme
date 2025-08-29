// Sound Effects and Toggle Logic

const SOUND_KEY = 'drape-sound-enabled';
const SOUND_SRC = '../assets/sounds/drifting-clouds-243725.mp3'; // royalty-free background music
const SOUND_POS_KEY = 'drape-sound-pos';
let soundEnabled = localStorage.getItem(SOUND_KEY) !== 'false';
let audio = null;
let lastSavedTime = 0;

function updateSoundIcon() {
	const icon = document.getElementById('soundIcon');
	if (!icon) return;
	icon.className = soundEnabled ? 'bi bi-volume-up' : 'bi bi-volume-mute';
}


function playBackgroundMusic() {
	if (!audio) {
		audio = new Audio(SOUND_SRC);
		audio.volume = 0.2;
		audio.loop = false; // We'll handle looping manually to reset position
		// Restore last position if available
		let pos = parseFloat(localStorage.getItem(SOUND_POS_KEY) || '0');
		if (!isNaN(pos) && pos > 0) {
			audio.currentTime = pos;
		}
		// Save position every 1s
		audio.ontimeupdate = function() {
			if (Math.abs(audio.currentTime - lastSavedTime) > 0.5) {
				localStorage.setItem(SOUND_POS_KEY, audio.currentTime);
				lastSavedTime = audio.currentTime;
			}
		};
		// When ended, restart from 0
		audio.onended = function() {
			audio.currentTime = 0;
			localStorage.setItem(SOUND_POS_KEY, 0);
			if (soundEnabled) audio.play();
		};
	}
	if (soundEnabled) {
		audio.play().catch(()=>{});
	} else {
		audio.pause();
	}
}

function toggleSound() {
	soundEnabled = !soundEnabled;
	localStorage.setItem(SOUND_KEY, soundEnabled);
	updateSoundIcon();
	playBackgroundMusic();
}

document.addEventListener('DOMContentLoaded', function() {
	const btn = document.getElementById('soundToggle');
	if (btn) {
		btn.addEventListener('click', toggleSound);
		updateSoundIcon();
		playBackgroundMusic();
		// Style the sound button with new theme
		btn.style.background = '#00bcd4';
		btn.style.color = '#fff';
		btn.style.border = '1.5px solid #007c91';
		btn.onmouseover = function(){ btn.style.background = '#00bcd4'; };
		btn.onmouseout = function(){ btn.style.background = '#00bcd4'; };
	}
	// Pause and save position before leaving page
	window.addEventListener('beforeunload', function() {
		if (audio) {
			localStorage.setItem(SOUND_POS_KEY, audio.currentTime);
		}
	});
});
