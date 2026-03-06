$(document).ready(function() {
    $('.btn-primary').on('click', function(e) {
        e.preventDefault();

        const card = $(this).closest('.game-card');
        const gameData = {
            id: Date.now(), 
            title: card.find('.card-title').text(),
            price: card.find('strong').text().replace('$', ''),
            image: card.find('img').attr('src')
        };

        let cart = JSON.parse(localStorage.getItem('gameCart')) || [];
       
        cart.push(gameData);
       
        localStorage.setItem('gameCart', JSON.stringify(cart));

        alert(gameData.title + " added to cart!");
    });

    $('.btn-success').on('click',function(e){
        e.preventDefault();
        const card = $(this).closest('.game-card');
        const gameData = {
            title: card.find('.card-title').text(),
            price: card.find('strong').text().replace('$',''),
            image:card.find('image').attr('src')
        };

        localStorage.setItem('checkoutItem',JSON.stringify([gameData]));
        window.location.href = "checkout.html";
    });
});

$(document).ready(function(){
    
    $("body").css("font-family","Segoe UI, sans-serif");
    $("body").css("background-color","#121212");
    $("body").css("color","#fff");
    $("body").css('background-image','url("background.jpg")',"no-repeat center center/cover");

    $(".navbar").css("border-radius","20px");
    $(".navbar").css("background-color","#2a2a2a");
    $(".navbar").css("padding","10px 20px 10px 15px");
    $(".navbar").css("margin-top","20px");
    $(".navbar").css("box-shadow","0 0 30px #00ffcc");

    $(".footer").css("background-color","#2a2a2a");
    $(".footer").css("text-align","center");
    $(".footer").css("padding","20px");
    $(".footer").css("justify-content","center");
    $(".footer").css("color","#aaa");
    $(".footer").css("margin-top","20px");

    $(".game-card img").css("height","200px");
    $(".game-card img").css("object-fit","cover");

    $(".game-card").css("background-color","#201414");
    $(".game-card").css("color","white");
    $(".game-card").css("transition","transform 0.3s");
    $(".game-card").css("box-shadow","0 0 30px #00ffcc");

    $(".game-card").focus(function(){
        $(".game-card").hover(function(){
            $(".game-card").css("transform","scale(1.03)");
        });
    });
});