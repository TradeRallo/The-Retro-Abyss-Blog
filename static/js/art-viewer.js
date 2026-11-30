
// ===== Art Viewer =====

const artCards = Array.from(
    document.querySelectorAll('.art-card')
);

const viewer = document.getElementById('artViewer');
const viewerImage = document.getElementById('viewerImage');

const viewerTitle = document.getElementById('viewerTitle');
const viewerDescription = document.getElementById('viewerDescription');
const viewerDate = document.getElementById('viewerDate');
const viewerCounter = document.getElementById('viewerCounter');

const closeBtn = document.getElementById('viewerClose');
const prevBtn = document.getElementById('viewerPrev');
const nextBtn = document.getElementById('viewerNext');

let currentArtIndex = 0;


// ===== Display Image =====

function showArt(index) {

    if (artCards.length === 0) return;

    currentArtIndex =
        (index + artCards.length) % artCards.length;

    const card = artCards[currentArtIndex];

    viewerImage.src = card.dataset.image;
    viewerImage.alt = card.dataset.title;

    viewerTitle.textContent = card.dataset.title;

    viewerDate.textContent = card.dataset.date || '';

    viewerDescription.textContent =
        card.dataset.description || '';

    viewerCounter.textContent =
        `${currentArtIndex + 1} / ${artCards.length}`;
}


// ===== Open Viewer =====

function openArtViewer(index) {

    showArt(index);

    viewer.classList.add('active');
    document.body.style.overflow = 'hidden';
}


// ===== Close Viewer =====

function closeArtViewer() {

    viewer.classList.remove('active');

    viewerImage.src = '';
    document.body.style.overflow = '';
}


// ===== Navigation =====

function showNextArt() {
    showArt(currentArtIndex + 1);
}

function showPrevArt() {
    showArt(currentArtIndex - 1);
}


// ===== Card Click =====

artCards.forEach((card, index) => {

    card.addEventListener('click', () => {
        openArtViewer(index);
    });

});


// ===== Button Events =====

closeBtn.addEventListener('click', closeArtViewer);

nextBtn.addEventListener('click', showNextArt);

prevBtn.addEventListener('click', showPrevArt);


// ===== Background Click =====

viewer.addEventListener('click', (event) => {

    if (event.target === viewer) {
        closeArtViewer();
    }

});


// ===== Keyboard Controls =====

document.addEventListener('keydown', (event) => {

    if (!viewer.classList.contains('active')) return;

    if (event.key === 'Escape') {
        closeArtViewer();
    }

    if (event.key === 'ArrowRight') {
        showNextArt();
    }

    if (event.key === 'ArrowLeft') {
        showPrevArt();
    }

});
