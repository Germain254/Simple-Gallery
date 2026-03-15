var grid = document.querySelector('.masonry');
var msnry = new Masonry(grid, {
  itemSelector: '.masonry-item',
  columnWidth: 200,
  gutter: 10
});


  document.querySelectorAll('.masonry-item video').forEach(video => {
    video.addEventListener('mouseenter', () => {
      video.play();
    });
    video.addEventListener('mouseleave', () => {
      video.pause();
      video.currentTime = 0; // reset to start when mouse leaves
    });
  });

