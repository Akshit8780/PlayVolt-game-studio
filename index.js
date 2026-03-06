$(document).ready(function()
    {
        $("body").css("font-family","Segoe UI, sans-serif");
        $("body").css("background-color","#121212");
        $("body").css("color","#fff");

        $(".navbar").css("background-color","#2a2a2a");
        $(".navbar").css("border-radius","20px");
        $(".navbar").css("margin-top","20px");
        $(".navbar").css("padding","10px 20px 10px 15px");
        $(".navbar").css("box-shadow","0 0 30px #00ffcc");
        
        $(".hero h1").css("font-size","3rem");

        $(".indeego-wrap").css("padding","40px 16px");
        $(".indeego-wrap").css("font-size","0.4rem, 1.5vw, 1.2rem");
        $(".indeego-wrap").css("font-family","Segoe UI, sans-sarif");

        $(".indeego-container").css("max-width","6000px");
        $(".indeego-container").css("margin","10px auot 10px auto");
        $(".indeego-container").css("background","1px solid var(--border)");
        $(".indeego-container").css("border-radius","16px");
        $(".indeego-container").css("padding","22px 20px");
        $(".indeego-container").css("background-filter","blur(6px)");
        $(".indeego-container").css("box-shadow","0 6px 18px rgb(0,0,0,0,25)");
        $(".indeego-container").css("justify-content","center");
        $(".indeego-container").css("background-color","#201414");

        $(".indeego-title").css("font-size","2.2rem, 2.9vw, 2.5rem");

        $(".footer").css("background-color","#2a2a2a");
        $(".footer").css("padding","20px");
        $(".footer").css("text-align","center");
        $(".footer").css("color","#aaa");
        $(".footer").css("justify-content","center");
        $(".footer").css("margin-top","20px");
    }
);

$("document").ready(function(){
  
    $(".btn-buy").on("click", function(){
         window.location.href="register.html"; 
        });
    $(".btn-buy").focus(function(){
         $(".btn-buy").hover(function(){
            $(".btn-buy").css("transform","scale(1.03)");
         });
    });
   
    $(".btn-buy").css("background-color","#00ffcc");
});

$("document").ready(function(){
    $(".hero").css("display","flex");
    $(".hero").css("height","50vh");
    $(".hero").css("margin-bottom","30px");
    $(".hero").css("justify-content","center");
    $(".hero").css("align-item","center");
    $(".hero").css("text-shadow","2px 2px 10px black");
    $(".hero").css("color","white");
    $(".hero").css("padding","auto");
    $(".hero").css('background-image','url("background.jpg")',"no-repeat center center/cover");

});