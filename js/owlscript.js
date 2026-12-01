$(function() {
    var main_carousel = $('.media-gallery-main-carousel');
    var thumbnail_carousel = $('.media-gallery-thumbnail-carousel');
    
    
    thumbnail_carousel.owlCarousel({
        items: 4,
        onInitialized: function(el) {
            $(el.target).find('.owl-item').first().addClass('synced');
            initialize_main();
        }
    });
    
    function initialize_main() {
        main_carousel.owlCarousel({
            lazyLoad: true,
            items: 1,
            thumbs: true,
            thumbsPrerendered: true,
            onInitialized: function(el) {
                sync_position(el);
            },
            onChanged: function(el) {
                sync_position(el);
            }
        });
    }
    
    
    function sync_position(el){
        var current = el.item.index;
        thumbnail_carousel
            .find(".owl-item")
            .removeClass("synced")
            .eq(current)
            .addClass("synced")
        if(thumbnail_carousel.data("owl.carousel") !== undefined){
            center(current)
        }
    }

    thumbnail_carousel.on("click", ".owl-item", function(e){
        e.preventDefault();
        var number = $(this).index();
        main_carousel.trigger('to.owl.carousel', number);
    });

    function center(number){
        var all_items = thumbnail_carousel.find('.owl-item');
        var visible_items = thumbnail_carousel.find('.owl-item.active');
        var carousel_data = thumbnail_carousel.data('owl.carousel');
        var num = number;
        var found = false;
        visible_items.each(function() {
            var index = $(this).index();
            if(number == index) {
                found = true;
            }
        });
        
        if(found===false){
            if(num > visible_items.last().index()) {
                thumbnail_carousel.trigger('to.owl.carousel', num);
            }
            else {
                if(num - 1 === -1){
                    num = 0;
                }
                thumbnail_carousel.trigger('to.owl.carousel', num);
            }
        } else if(num === visible_items.last().index()){
            thumbnail_carousel.trigger("to.owl.carousel", visible_items.last().index())
        } else if(num === visible_items.first().index()){
            thumbnail_carousel.trigger("to.owl.carousel", num)
        }

    }
});