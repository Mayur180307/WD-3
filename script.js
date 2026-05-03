let total = 0;

function add(x){
    total += x;
    update();
}

function update(){
    document.getElementById("total").value = "₹ "+total;

    let qr = document.getElementById("qr");
    if(qr){
        qr.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=school@upi&am=${total}`;
    }
}

function show(method){
    document.getElementById("upi").classList.add("hidden");
    document.getElementById("card").classList.add("hidden");

    if(method=="upi") document.getElementById("upi").classList.remove("hidden");
    if(method=="card") document.getElementById("card").classList.remove("hidden");
}

function pay(){
    if(total==0){
        alert("Add amount");
        return;
    }

    document.getElementById("msg").innerHTML="Payment Done ₹"+total;
}