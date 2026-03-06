$(document).ready(function() {
    function loadCheckout() {
        let items = JSON.parse(localStorage.getItem('checkoutItem'));
        if (!items) {
            items = JSON.parse(localStorage.getItem('gameCart')) || [];
        }

        const listContainer = $('#checkout-list');
        let total = 0;
        listContainer.empty();

        if (items.length === 0) {
            alert("Nothing to checkout!");
            window.location.href = "games.html";
            return;
        }

        items.forEach(item => {
            total += parseFloat(item.price);
            listContainer.append(`
                <li class="list-group-item d-flex justify-content-between">
                    <span>${item.title}</span>
                    <span class="text-info">$${item.price}</span>
                </li>
            `);
        });

        $('#checkout-total').text('$' + total.toFixed(2));
    }

    $('#payment-form').on('submit', function(e) {
        e.preventDefault();
        alert("Success! Your order is placed.");
        localStorage.removeItem('gameCart');
        localStorage.removeItem('checkoutItem');
        window.location.href = "index.html";
    });

    $(window).on('beforeunload', function() {
        localStorage.removeItem('checkoutItem');
    });

    loadCheckout();

    $('#cancel').on('click',function(){
        if(confirm("Are you sure you want to cancel ? Your progress will be lost.")){
            localStorage.removeItem('checkoutItem');
            localStorage.removeItem('gameCart');
            window.location.href="games.html";
        }
    });
});

$(document).ready(function(){
   
    $("body").css("font-family","Segoe UI, sans-serif");
    $("body").css("background-color","#121212");
    $("body").css("color","#fff");
    $("body").css("padding-top","80px");
    $("body").css('background-image','url("background.jpg")');

    $(".navbar").css("background-color","#2a2a2a");
    $(".navbar").css("margin-top","20px");
    $(".navbar").css("border-radius","20px");
    $(".navbar").css("box-shadow","0 0 30px #00ffcc");
    $(".navbar").css("padding","10px 20px 10px 15px");

    $("#bill").css("background-color","#201414");
    $("#bill").css("color","white");
    $("#bill").css("padding","20px");
    $("#bill").css("border-radius","10px");
    $("#bill").css("max-width","1000px");
    $("#bill").css("justify-content","center");
    $("#bill").css("margin","auto");

    $("#order").css("background-color","#201414");
    $("#order").css("color","white");
    $("#order").css("padding","20px");
    $("#order").css("border-radius","10px");
    $("#order").css("max-width","1000px");
    $("#order").css("justify-content","center");
    $("#order").css("margin","auto");
    $("#order").css("margin-top","40px");
    $("#order").css("margin-bottom","40px");

    $(".footer").css("background-color","#2a2a2a");
    $(".footer").css("text-align","center");
    $(".footer").css("padding","20px");
    $(".footer").css("margin-top","20px");
    $(".footer").css("justify-content","center");
    $(".footer").css("color","#aaa");

});