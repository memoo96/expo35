var width = $(window).width();

$(document).ready(function () {


    $('[data-toggle="tooltip"]').tooltip();


    $('.navbar-toggler-icon').click(function(){
        $('.Body_overlay').css('display','block');
    })

    $('#CloseNavMenu').click(function(){
        $('.Body_overlay').css('display','none');
    })


    $(function () {
        $("ul.dropdown-menu [data-toggle='dropdown']").on("click", function (event) {
            event.preventDefault();
            event.stopPropagation();

            $(this).siblings().toggleClass("show");


            if (!$(this).next().hasClass('show')) {
                $(this).parents('.dropdown-menu').first().find('.show').removeClass("show");
            }
            $(this).parents('li.nav-item.dropdown.show').on('hidden.bs.dropdown', function (e) {
                $('.dropdown-submenu .show').removeClass("show");
            });

        });
    });

    $(document).on("click", function (event) {
        if ($(this).width() <= 991) {
            var $trigger = $(".navbar-new-bottom");
            if ($trigger !== event.target && !$trigger.has(event.target).length) {
                $("#navbarContent").removeClass('show');
                $('.navbar-toggler').addClass("collapsed");
                $('.Body_overlay').css('display','none');
            }
        }
    });

    $('.search_box_popup .search_input').focus(function(){
        $('.search_box_popup .search_btn').css({
            'visibility':'visible',
            'opacity':'1'
        })
        $(this).css('margin-bottom','20px');
    })


    $(function () {
        let second = 1000,
            minute = second * 60,
            hour = minute * 60,
            day = hour * 24;
        let distance = 1000000000;
        let downtimer = function () {

            distance -= 1000;
            if (distance <= 999) {
                clearInterval(x);
            }
            $('.timer #days').html(Math.floor(distance / (day)));
            $('.timer #hours').html(Math.floor((distance % (day)) / (hour)));
            $('.timer #minutes').html(Math.floor((distance % (hour)) / (minute)));
            $('.timer #seconds').html(Math.floor((distance % (minute)) / second));

        }
        downtimer();
        x = setInterval(downtimer, second);

    })

    

    var countSec = false;
    $(window).scroll(function(){
        var sc = $(this).scrollTop();
        if(!countSec && sc > 1000) {
           countSec = true;
            $(".time").countTo(); 
        }
    });


    // $(window).scroll(function(){
    //     jQuery('.time').countTo({
    //         onComplete: function() {
    //             setTimeout(function(){
    //             jQuery('.time').countTo('restart');
    //             }, 500);
    //         }
    //     });
    // });


    var scrollButton = $(".scroll_top");
    $(window).scroll(function () {
        $(this).scrollTop() > 500 ? scrollButton.show() : scrollButton.hide();
    });

    scrollButton.click(function () {
        $("html,body").animate({ scrollTop: 0 }, 1000);
    });



    $(window).scroll(function () {
        if ($(this).width() > 991) {
            var sc = $(this).scrollTop();
            if (sc > 10) {
                $('.headSection').css({'display': 'none'});
                $('.navbar-new-top').css({'top': '0'});
                $('.navbar-new-bottom').css({'top': '100px'});
            }    
            else {
                $('.headSection').css({'display': 'block'});
                $('.navbar-new-top').css({'top': '46px'});
                $('.navbar-new-bottom').css({'top': '146px'});
            }
        }
    });


    $(window).resize(function () {
        if ($(this).width() != width) {
            if ($(window).width() <= 991) {
                $('.headSection').css({'display': 'none'});
                $('.navbar-new-top').css({'top': '0'});
                // $('.navbar-new-bottom').css({'top': '90px'});
                $('.navbar-new-bottom').css({'top': '0'});
                $('.Filter_Mobile').css('display','none');
            } 
            else {
                $('.headSection').css({'display': 'block'});
                $('.navbar-new-top').css({'top': '46px'});
                $('.navbar-new-bottom').css({'top': '146px'});
                $('.Filter_Mobile').css('display','block');
                $('.Body_overlay').css('display','none');
            }
            width = $(window).width();
        }
    });



   


    $('.newsteller .email-box .subscribeInp').focus(function(){
        $('.newsteller .email-box i').css({
            'color':'#DFC078'
        })
    })
    $('.newsteller .email-box .subscribeInp').focusout(function(){
        $('.newsteller .email-box i').css({
            'color':'#d0d0d0'
        })
    })

    $('.search-box .form-control').focus(function(){
        $('.search-box i').css({
            'color':'#DFC078'
        })
    })
    $('.search-box .form-control').focusout(function(){
        $('.search-box i').css({
            'color':'#000'
        })
    })


    $(".CardItem .image img,#News .Content .item img,#News .Content .carousel-inner img,#Ads img,.Exhibitor_item .image img,.Speaker_Item .image img,.Sponsor_Item .image img,.Shop_item .image img,.recentItem .image img,.Conference_item .image img,.table-bordered td .productImg,#NewsDetails .NewsContent .image img,#NewsDetails .RelatedNews .NewsItem .image img,#ProductDetails .ProductSlider .carousel-inner img,#ProductDetails .ProductSlider .item img,#SpeakerDetails .content .image img").on("error", function () {
        $(this).attr('src', 'images/NoImage.png');
    });

    $('#FilterBtn').click(function(){
        $('.Filter_Mobile').slideToggle();
    })

    var FavIcon = 0;  
    $('.Shop_item .image img.favShop,.Shop_Item_List img.favShop,#ProductDetails  .Product_content .AddToFav img').click(function(){
        if (FavIcon == 0) {
            $(this).attr('src', 'images/favShopSelected.png');
            FavIcon = 1;
        } 
        else if(FavIcon == 1) {
            $(this).attr('src', 'images/favShop.png');
            FavIcon = 0;
        }
    });

    

    $('.minus-btn').on('click', function(e) {
        e.preventDefault();
        var $this = $(this);
        var $input = $this.closest('div').find('input');
        var value = parseInt($input.val());
     
        if (value > 1) {
            value = value - 1;
        } else {
            value = 0;
        }
     
        $input.val(value);
        
    });
     
    $('.plus-btn').on('click', function(e) {
        e.preventDefault();
        var $this = $(this);
        var $input = $this.closest('div').find('input');
        var value = parseInt($input.val());
    
        if (value < 100) {
            value = value + 1;
        } else {
            value =100;
        }
    
        $input.val(value);
    });


    $('#MyAddress .content .NewAddressButton button').click(function(){
        $('#MyAddress .content .Form').slideDown(1000);
        $('html, body').animate({
            scrollTop: $("#MyAddress .content .Form").offset().top-100
        }, 1000);
    })
    $('#MyAddress .content .Form .AddButton .CancelBtn').click(function(){
        $('#MyAddress .content .Form').slideUp(1000);
        $('html, body').animate({
            scrollTop: $("#MyAddress").offset().top-100
        }, 1000);
    })
   


});






