function validation(){
    var name = document.getElementById("name").Value;
        var name = document.getElementById("age").Value;
            var name = document.getElementById("city").Value;

    var validname = checkfield("name",/^[A-Za-z]+$.test  (name))
     var validname = checkfield("age",/^[0-9].test  (name))
     var validname = checkfield("city",city !=="")
}
function checkfield(id,isvalid)

if(isValid){
    document.getElementById(id+"_error").style.visibility = "hidden";
    document.getElementById(id).style.borderColor = "black"
}else{
    document.getElementById(id+"_error").style.visibility = "visible";
    document.getElementById(id).style.borderColor = "red"
}


