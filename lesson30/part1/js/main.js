var x = 5
if (x = 2){
    console.log(x is greater than 2)
}else{
    console.log(x is less than 2)
}

var input = document.getElementById("input-id");
var button = document.getElementById("btn-id"); 
varr Text = document.getElementById("text-id")

button.onclick = function(){
    h1.innerHTML = input.value;
}

var numri1 = document.getElementById("input1_id");
var numri1 = document.getElementById("input2_id");
var butoniimbledhjes = document.getElementById("btn2_id");
var pergjigja = document.getElementById("answwe_id");

butoniimbledhjes.onclick = function(){
    pergjigja.innerHTML = parseInt(numri1.value) + parseInt(numri2.value);
}

var numri1 = document.getElementById("input3_id");
var numri1 = document.getElementById("input4_id");
var butoniimbledhjes = document.getElementById("btn4_id");
var pergjigja = document.getElementById("answwe_id");

butoniimbledhjes.onclick = function(){
    pergjigja.innerHTML = parseInt(numri3.value) + parseInt(numri4.value);
    answer2.innerHTML = parseInt(numri3.value) - parseInt(numri4.value4);
}