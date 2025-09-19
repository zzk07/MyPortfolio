$(document).ready(function(){
    $('.header').height($(window).height());
    

    $('a[href^="#"]').on('click', function(event) {
        var target = $(this.getAttribute('href'));
        if( target.length ) {
            event.preventDefault();
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 70
            }, 1000);
        }
    });
    
    $('input[type="submit"]').on('click', function(e) {
        e.preventDefault();
        alert('Дякую за ваше повідомлення! Я зв\'яжуся з вами найближчим часом.');
    });
});