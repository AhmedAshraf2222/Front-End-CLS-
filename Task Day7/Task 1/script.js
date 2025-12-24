var images = [
    '/Task 1/SlideShow/1.jpg',
    '/Task 1/SlideShow/2.jpg',
    '/Task 1/SlideShow/3.jpg',
    '/Task 1/SlideShow/4.jpg',
    '/Task 1/SlideShow/5.jpg',
    '/Task 1/SlideShow/6.jpg'
];

var currentIndex = 0;
var slideInterval = null;

var imgElement = document.getElementById('pic');
imgElement.src = images[currentIndex];

function nextPic() {
    currentIndex = (currentIndex + 1) % images.length;
    imgElement.src = images[currentIndex];
}

function prevPic() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    imgElement.src = images[currentIndex];
}

function startSlideShow() {
    if (slideInterval === null) {
        slideInterval = setInterval(nextPic, 2000);
    }
}

function stopSlideShow() {
    clearInterval(slideInterval);
    slideInterval = null;
}
