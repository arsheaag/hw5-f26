var video;

window.addEventListener("load", function() {
	console.log("Good job opening the window")

	video = document.querySelector("#player1");
	video.autoplay = false;
	video.pause();

	slider.value = video.volume * 100;
	//volumeDisplay.textContent = slider.value + "%";
});

// document.querySelector("#play").addEventListener("click", function() {
// 	console.log("Play Video");
// });

var muteButton = document.querySelector("#mute");
var slider = document.querySelector("#slider");
var volumeDisplay = document.querySelector("#volume");

document.querySelector("#play").addEventListener("click", function() {
	console.log("Play Video");
	video.play();
	volumeDisplay.textContent = slider.value + "%";
});

document.querySelector("#pause").addEventListener("click", function() {
	video.pause();
});

document.querySelector("#slower").addEventListener("click", function() {
	var newSpeed = video.playbackRate * 0.9;

	if (newSpeed < 0.25) {
		newSpeed = 0.25;
	}

	video.playbackRate = newSpeed;
	console.log(video.playbackRate);
});

document.querySelector("#faster").addEventListener("click", function() {
	var newSpeed = video.playbackRate / 0.9;

	if (newSpeed > 4) {
		newSpeed = 4;
	}

	video.playbackRate = newSpeed;
	console.log(video.playbackRate);
});

document.querySelector("#skip").addEventListener("click", function() {
	if (video.duration > 0) {
		var newTime = video.currentTime + 60;

		if (newTime >= video.duration) {
			video.pause();
			video.currentTime = 0;
		} else {
			video.currentTime = newTime;
		}

		console.log(video.currentTime);
	}
});

muteButton.addEventListener("click", function() {
	if (video.muted) {
		video.muted = false;
		muteButton.textContent = "Mute";
	} else {
		video.muted = true;
		muteButton.textContent = "Unmute";
	}
});

slider.addEventListener("input", function() {
	video.volume = slider.value / 100;
	volumeDisplay.textContent = slider.value + "%";
});

document.querySelector("#vintage").addEventListener("click", function() {
	video.classList.add("oldSchool");
});

document.querySelector("#orig").addEventListener("click", function() {
	video.classList.remove("oldSchool");
});