$(document).ready(function(){
  $('#floweringContents').slick({
    slidesToShow: 3,
    slidesToScroll: 1,
    centerMode: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2000,
    dots: false,
    arrows: false,
    focusOnSelect: true
  });

  // Add title overlay
  $('.floweringBox').each(function(){
    var title = $(this).data('title');
    $(this).append('<div class="floweringTitle">'+title+'</div>');
  });
});
