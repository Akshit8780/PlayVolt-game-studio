$(document).ready(function() {
    const userData = localStorage.getItem('PlayVoltuser');

    if (!userData) {
        alert("You must login first");
        window.location.href = "register.html";
    } else {
        const user = JSON.parse(userData);

        $('#profName').text(user.name);
        $('#profPhone').text(user.phone);
        $('#profEmail').text(user.email);
        $('#profAge').text(user.age);
        $('#profGender').text(user.gender);
        console.log("Profile loaded for: "+user.name);
    }

    $('#logout').on('click', function() {
        localStorage.removeItem('PlayVoltuser');
        window.location.href = "index.html";
    });

});

$(document).ready(function(){
    
    $("body").css("font-family","Segoe UI, sans-serif");
    $("body").css("background-color","#121212");
    $("body").css("color","#fff");
    $("body").css("padding-top","80px");
    $("body").css('background-image','url("background.jpg")');

    $(".navbar").css("background-color","#2a2a2a");
    $(".navbar").css("border-radius","20px");
    $(".navbar").css("margin-top","20px");
    $(".navbar").css("padding","10px 20px 10px 15px");
    $(".navbar").css("box-shadow","0 0 30px #00ffcc");

    $(".profile-container").css("max-width","1000px");
    $(".profile-container").css("margin","50px auto");
    $(".profile-container").css("padding","30px");
    $(".profile-container").css("background-color","#201414");
    $(".profile-container").css("border-radius","10px");
    $(".profile-container").css("box-shadow","0 0 30px #00ffcc");
    $(".profile-container").css("color","white");

    $(".profile-header").css("text-align","center");
    $(".profile-header").css("margin-bottom","30px");

    $(".footer").css("background-color","#2a2a2a");
    $(".footer").css("padding","20px");
    $(".footer").css("text-align","center");
    $(".footer").css("color","#aaa");
    $(".footer").css("justify-content","center");
    $(".footer").css("margin-top","200px");
});