$(document).ready(function() {
    function renderCart() {
        const cart = JSON.parse(localStorage.getItem('gameCart')) || [];
        const container = $('#cartItems');
        let total = 0;

        container.empty();

        if (cart.length === 0) {
            container.append('<tr><td colspan="4" class="py-5">Your cart is currently empty. <a href="games.html" class="text-info">Go Shopping</a></td></tr>');
            $('#cartTotal').text('Total: $0.00');
            return;
        }

        cart.forEach((item, index) => {
            total += parseFloat(item.price);
            const row = `
                <tr>
                    <td><img src="${item.image}" alt="${item.title}"></td>
                    <td>${item.title}</td>
                    <td>$${item.price}</td>
                    <td><button class="btn btn-danger btn-sm remove-item" data-index="${index}">Remove</button></td>
                </tr>
            `;
            container.append(row);
        });

        $('#cartTotal').text('Total: $' + total.toFixed(2));
    }

    $(document).on('click', '.remove-item', function() {
        let cart = JSON.parse(localStorage.getItem('gameCart')) || [];
        const index = $(this).data('index');
        
        cart.splice(index, 1);
        localStorage.setItem('gameCart', JSON.stringify(cart));
        renderCart();
    });

    $('#clearCart').on('click', function() {
        if(confirm("Are you sure you want to clear your cart?")) {
            localStorage.removeItem('gameCart');
            renderCart();
        }
    });

    renderCart();
});

$(document).ready(function(){

    $("body").css("font-family","Segoe UI, sans-serif");
    $("body").css("background-color","#121212");
    $("body").css("color","#fff");
    $("body").css('background-image','url("background.jpg")',"no-repeat center center/cover");

    $(".navbar").css("background-color","#2a2a2a");
    $(".navbar").css("margin-top","20px");
    $(".navbar").css("border-radius","20px");
    $(".navbar").css("box-shadow","0 0 30px #00ffcc");
    $(".navbar").css("padding","10px 20px 10px 15px");

    $(".cart-table img").css("height","100px");
    $(".cart-table img").css("width","140px");
    $(".cart-table img").css("object-fit","cover");

    $(".footer").css("background-color","#2a2a2a");
    $(".footer").css("text-align","center");
    $(".footer").css("padding","20px");
    $(".footer").css("justify-content","center");
    $(".footer").css("color","#aaa");
    $(".footer").css("margin-top","20px");
});