// ===== Арт-вьювер =====

let artIndex = 0;

const artImg = document.getElementById('currentArt');
document.getElementById('nextArt').addEventListener('click', () => {
    artIndex = (artIndex + 1) % arts.length;
    artImg.src = arts[artIndex];
});
document.getElementById('prevArt').addEventListener('click', () => {
    artIndex = (artIndex - 1 + arts.length) % arts.length;
    artImg.src = arts[artIndex];
});

// ===== Музыкальный плеер =====

let songIndex = 0;
const player = document.getElementById('musicPlayer');

document.getElementById('playBtn').addEventListener('click', () => player.play());
document.getElementById('pauseBtn').addEventListener('click', () => player.pause());
document.getElementById('nextSong').addEventListener('click', () => {
    songIndex = (songIndex + 1) % songs.length;
    player.src = songs[songIndex];
    player.play();
});

// ===== Gallery Navigation =====
const galleryTabs = document.querySelectorAll('.gallery-tab');
const gallerySections = document.querySelectorAll('.gallery-section');

galleryTabs.forEach(tab => {
    tab.addEventListener('click', () => {

        // Сбрасываем активное состояние кнопок
        galleryTabs.forEach(item => {
            item.classList.remove('active');
        });

        // Скрываем все разделы
        gallerySections.forEach(section => {
            section.classList.remove('active');
        });

        // Активируем выбранную кнопку
        tab.classList.add('active');

        // Показываем соответствующий раздел
        const target = document.getElementById(tab.dataset.target);
        target.classList.add('active');
    });
});