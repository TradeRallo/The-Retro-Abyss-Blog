
// ====================== Music Player ======================

// ===== Elements =====

const musicCards = Array.from(
    document.querySelectorAll('.music-card')
);

const player = document.getElementById('musicPlayer');
const audio = document.getElementById('musicAudio');

const playerCover = document.getElementById('playerCover');
const playerTitle = document.getElementById('playerTitle');
const playerDescription = document.getElementById('playerDescription');
const playerDate = document.getElementById('playerDate');

const closeBtn = document.getElementById('playerClose');
const playPauseBtn = document.getElementById('playPauseBtn');
const playPauseIcon = document.getElementById('playPauseIcon');

const progressBar = document.getElementById('progressBar');
const currentTime = document.getElementById('currentTime');
const duration = document.getElementById('duration');

const volumeBar = document.getElementById('volumeBar');

const prevTrackBtn = document.getElementById('prevTrackBtn');
const nextTrackBtn = document.getElementById('nextTrackBtn');

const playModeBtn = document.getElementById('playModeBtn');
const playModeIcon = document.getElementById('playModeIcon');
const playModeText = document.getElementById('playModeText');


// ===== Playlist State =====

// 0 — один трек
// 1 — повтор одного трека
// 2 — все треки подряд

let currentTrackIndex = -1;
let playMode = 0;
let isSeeking = false;

const playModes = [
    { icon: '▶', text: 'PLAY ONCE' },
    { icon: '↻¹', text: 'REPEAT ONE' },
    { icon: '↻', text: 'PLAY ALL' }
];


// ===== Helpers =====

function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return '0:00';

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    return `${minutes}:${String(remainingSeconds).padStart(2, '0')}`;
}

function updatePlayButton() {
    playPauseIcon.textContent = audio.paused ? '▶' : 'Ⅱ';
}

function updatePlayMode() {
    const mode = playModes[playMode];

    playModeIcon.textContent = mode.icon;
    playModeText.textContent = mode.text;

    playModeBtn.setAttribute(
        'aria-label',
        `Playback mode: ${mode.text}`
    );
}


// ===== Open Player =====

function openPlayer(card) {

    audio.pause();

    currentTrackIndex = musicCards.indexOf(card);
    isSeeking = false;

    // Track information
    playerTitle.textContent = card.dataset.title;
    playerDescription.textContent = card.dataset.description || '';
    playerDate.textContent = card.dataset.date || '';

    // Album cover
    if (card.dataset.cover) {
        playerCover.src = card.dataset.cover;
        playerCover.alt = card.dataset.title;
        playerCover.style.display = 'block';
    } else {
        playerCover.removeAttribute('src');
        playerCover.style.display = 'none';
    }

    // Audio source
    audio.src = card.dataset.audio;
    audio.load();

    // Reset progress
    progressBar.value = 0;
    currentTime.textContent = '0:00';
    duration.textContent = '0:00';

    // Open overlay
    player.classList.add('active');
    document.body.style.overflow = 'hidden';

    updatePlayButton();

    // Start playback
    audio.play()
        .then(updatePlayButton)
        .catch(updatePlayButton);
}


// ===== Close Player =====

function closePlayer() {

    audio.pause();
    audio.removeAttribute('src');
    audio.load();

    player.classList.remove('active');
    document.body.style.overflow = '';

    currentTrackIndex = -1;
    isSeeking = false;

    progressBar.value = 0;
    currentTime.textContent = '0:00';
    duration.textContent = '0:00';

    updatePlayButton();
}


// ===== Play / Pause =====

playPauseBtn.addEventListener('click', () => {

    if (!audio.src) return;

    if (audio.paused) {
        audio.play()
            .then(updatePlayButton)
            .catch(updatePlayButton);
    } else {
        audio.pause();
        updatePlayButton();
    }

});

audio.addEventListener('play', updatePlayButton);
audio.addEventListener('pause', updatePlayButton);


// ===== Audio Progress =====

audio.addEventListener('loadedmetadata', () => {
    duration.textContent = formatTime(audio.duration);
});

audio.addEventListener('timeupdate', () => {

    currentTime.textContent = formatTime(audio.currentTime);

    if (
        !isSeeking &&
        Number.isFinite(audio.duration) &&
        audio.duration > 0
    ) {
        progressBar.value =
            (audio.currentTime / audio.duration) * 100;
    }

});

// Начало перемотки
progressBar.addEventListener('pointerdown', () => {
    isSeeking = true;
});

// Предварительный просмотр позиции
progressBar.addEventListener('input', () => {

    if (Number.isFinite(audio.duration) && audio.duration > 0) {

        const seekTime =
            (Number(progressBar.value) / 100) * audio.duration;

        currentTime.textContent = formatTime(seekTime);
    }

});

// Применение перемотки
function finishSeeking() {

    if (!isSeeking) return;

    if (Number.isFinite(audio.duration) && audio.duration > 0) {

        audio.currentTime =
            (Number(progressBar.value) / 100) * audio.duration;

    }

    isSeeking = false;
}

progressBar.addEventListener('change', finishSeeking);
progressBar.addEventListener('pointerup', finishSeeking);
progressBar.addEventListener('pointercancel', finishSeeking);


// ===== Volume =====

audio.volume = Number(volumeBar.value);

volumeBar.addEventListener('input', () => {
    audio.volume = Number(volumeBar.value);
});


// ===== Playback Mode =====

playModeBtn.addEventListener('click', () => {

    playMode = (playMode + 1) % playModes.length;

    updatePlayMode();

});


// ===== Track Navigation =====

function playNextTrack() {

    if (musicCards.length === 0 || currentTrackIndex === -1) return;

    const nextIndex =
        (currentTrackIndex + 1) % musicCards.length;

    openPlayer(musicCards[nextIndex]);
}

function playPreviousTrack() {

    if (musicCards.length === 0 || currentTrackIndex === -1) return;

    const previousIndex =
        (currentTrackIndex - 1 + musicCards.length)
        % musicCards.length;

    openPlayer(musicCards[previousIndex]);
}

prevTrackBtn.addEventListener('click', playPreviousTrack);
nextTrackBtn.addEventListener('click', playNextTrack);


// ===== Track Ended =====

audio.addEventListener('ended', () => {

    switch (playMode) {

        // Один трек — остановка
        case 0:
            updatePlayButton();
            break;

        // Повтор текущего трека
        case 1:
            audio.currentTime = 0;

            audio.play()
                .then(updatePlayButton)
                .catch(updatePlayButton);

            break;

        // Все треки подряд
        case 2:

            if (currentTrackIndex < musicCards.length - 1) {
                playNextTrack();
            } else {
                updatePlayButton();
            }

            break;
    }

});


// ===== Card Click =====

musicCards.forEach(card => {

    card.addEventListener('click', () => {
        openPlayer(card);
    });

    card.addEventListener('keydown', event => {

        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            openPlayer(card);
        }

    });

});


// ===== Close Button =====

closeBtn.addEventListener('click', closePlayer);


// ===== Background Click =====

player.addEventListener('click', event => {

    if (event.target === player) {
        closePlayer();
    }

});


// ===== Keyboard Controls =====

document.addEventListener('keydown', event => {

    if (!player.classList.contains('active')) return;

    if (event.key === 'Escape') {
        closePlayer();
        return;
    }

    if (event.code === 'Space' &&
        event.target.tagName !== 'INPUT') {

        event.preventDefault();

        if (audio.paused) {
            if (audio.src) {
                audio.play()
                    .then(updatePlayButton)
                    .catch(updatePlayButton);
            }
        } else {
            audio.pause();
            updatePlayButton();
        }

        return;
    }

    if (event.key === 'ArrowRight' &&
        event.target.tagName !== 'INPUT') {

        playNextTrack();
    }

    if (event.key === 'ArrowLeft' &&
        event.target.tagName !== 'INPUT') {

        playPreviousTrack();
    }

});


// ===== Initialization =====

updatePlayMode();
updatePlayButton();
