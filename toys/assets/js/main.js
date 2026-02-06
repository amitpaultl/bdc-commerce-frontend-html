(function ($) {
    "use strict";

    
  /*-------------------------------------------
  preloader Start
  --------------------------------------------- */

    $(window).on('load',function () {
      $('#bdfLoader').fadeOut();
      $('#bdfPreloaderBg')
          .delay(350)
          .fadeOut('slow');
      $('body')
          .delay(350)
      });

  /*------------------
  Preloader End
  ---------------------*/

  


$(document).ready(function () {
  
/*---------------------------------
  mousemove menu start
-----------------------------------*/

/*---------------------------------
  mousemove  menu end
-----------------------------------*/
    // Wow Animation
    new WOW().init();

/*---------------------------------
  masonry  menu start
-----------------------------------*/

$('.bdf-step-masonry').masonry();

/*---------------------------------
  masonry  menu end
-----------------------------------*/


/*---------------------------------
  magnificPopup area  start
-----------------------------------*/

  $('.bdf-magnific-img').magnificPopup({
      delegate: 'a', 
      type: 'image',
      gallery: {
        enabled: true
      },
  });

  $('.bdf-popup-video').magnificPopup({
    type: 'iframe'
  });

/*---------------------------------
  magnificPopup area  end
-----------------------------------*/






});


})(jQuery);
