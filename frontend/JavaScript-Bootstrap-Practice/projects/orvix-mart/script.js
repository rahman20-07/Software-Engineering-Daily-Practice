function buyProduct(name, price){
    let quantity = prompt("Enter product quantity : ");

    if(quantity === null){
        alert("Shopping Cancelled!!");
        return;
    }

    let trimmedQuantity = quantity.trim();
    let parsedQuantity = Number(trimmedQuantity);


    if(trimmedQuantity ==="" || parsedQuantity <= 0 || isNaN(parsedQuantity) || !Number.isInteger(parsedQuantity)){
        alert("Please enter a valid whole quantity!");
        return;
    }


    let total = price * parsedQuantity;
    alert("Product: "+ name + "\nQuantity: "+ parsedQuantity + "\nTotal: ₹ "+ total.toLocaleString("en-IN"));

    let confirmOrder = confirm("Do you want to confirm your order?");

    const resultBox = document.getElementById("result");

    if(confirmOrder){
        let customerName = prompt("Enter your name:");
        if(customerName === null || customerName.trim() === ""){
            alert("Customer name is required!");
            return;
        }else{
            // 1. Neeche wale '#result' box mein Order Summary ka HTML structure daala
            resultBox.innerHTML =
                "<h4 class='fw-bold text-primary mb-3'>Order Summary</h4>" +
                "<p class='fs-5 mb-1'><strong>Customer:</strong> <span id='safeCustomerName'></span></p>" +
                "<p class='fs-5 mb-1'><strong>Product:</strong> " + name + "</p>" +
                "<p class='fs-5 mb-1'><strong>Price:</strong> ₹" + price.toLocaleString("en-IN") + "</p>" +
                "<p class='fs-5 mb-2'><strong>Quantity:</strong> " + parsedQuantity + "</p>" +
                "<h4 class='fw-bold text-dark border-top pt-2'>Total: ₹" + total.toLocaleString("en-IN") + "</h4>" +
                "<p class='text-success fw-bold fs-5 mt-3 mb-1'>Order Placed Successfully!</p>" +
                "<h5 class='fw-bold mb-0'>Thank You for Shopping!!!</h5>";

            // 2. Customer ka naam 'textContent' se safely insert kiya taaki koi HTML tag run na ho
            document.getElementById("safeCustomerName").textContent = customerName.trim();

            // 3. Final success popup dikhaya
            alert("Order placed successfully!");
        }

    }else{
        resultBox.innerHTML =  "<p class='fs-3 fw-bold text-danger mb-0'>Order Cancelled!!</p>";
        alert("Your order has been cancelled !!");
    }

}
