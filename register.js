$(document).ready(function(){
  $('.tab-pane').removeClass('show active');
  $('#login').addClass('show active');
  $('#login-tab').addClass('active');
  $('#register-tab').removeClass('active');

  $('#authTabs button').on('click',function(e){
    e.preventDefault();
    $('.nav-link').removeClass('show active');
    $('.tab-pane').removeClass('show active');
    $(this).addClass('active');
    $($(this).attr('data-bs-target')).addClass('show active');
  });
   
   $('#register form').on('submit',function(){
   
        $('#login').hide();
        const userData = {
             name : $('#registerName').val().trim(),
             phone : $('#registerPhone').val(),
             age : parseInt($('#registerAge').val()),
             gender : $('input[name="genderOptions"]:checked').val(),
             email : $('#registerEmail').val().trim(),
             pass : $('#registerPassword').val(),
             confirm : $('#registerConfirmPassword').val(),
        };
   
    localStorage.setItem('PlayVoltuser',JSON.stringify(userData));

    alert("Registration Successfull ! now login.");

        $('#login-tab').click();

   });

   $('#login form').on('submit',function(){
    
    $('#register').hide();

    const inputEmail = $('#loginEmail').val().trim();
    const inputPass = $('#loginPassword').val();
    const storedData = localStorage.getItem('PlayVoltuser');
   
    if (storedData){
        const user = JSON.parse(storedData);

        if(inputEmail === user.email && inputPass === user.pass){
            alert("Welcome "+user.name+" !");
            window.location.href="profile.html";
        }
        else{
            alert("Invalid email or password.");
        }
    }else{
        alert("No user found. Please register if you haven't !");
    }
    return false;
       
   });

});

$(document).ready(function(){
    
    $("body").css("font-family","Segoe UI, sans-serif");
    $("body").css("background-color","#121212");
    $("body").css("color","#fff");
    $("body").css("padding-top","80px");
    $("body").css('background-image','url("background.jpg")');

    $(".form-container").css("max-width","1000px");
    $(".form-container").css("max-height","1000px");
    $(".form-container").css("margin","80px auto");
    $(".form-container").css("padding","40px");
    $(".form-container").css("background","#201414");
    $(".form-container").css("border-radius","10px");
    $(".form-container").css("box-shadow","0 0 30px #00ffcc");

    $(".navbar").css("background-color","#2a2a2a");
    $(".navbar").css("border-radius","20px");
    $(".navbar").css("margin-top","20px");
    $(".navbar").css("padding","10px 20px 10px 15px");
    $(".navbar").css("box-shadow","0 0 30px #00ffcc");

    $(".footer").css("background-color","#2a2a2a");
    $(".footer").css("padding","20px");
    $(".footer").css("text-align","center");
    $(".footer").css("color","#aaa");
    $(".footer").css("justify-content","center");
    $(".footer").css("margin-top","200px");
});