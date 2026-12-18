var dr =document.getElementById("dness") ;
document.addEventListener( "mousemove", function(e){
dr.style.setProperty("--x",e.clientX+"px");
dr.style.setProperty("--y",e.clientY+"px");
} );

var tb= document.getElementById("t");
var lb=document.getElementById("l");
var flb=document.getElementById("f") ;

tb.addEventListener("click",function(){
    document.body.className="torch";

})
lb.addEventListener("click",function(){
    document.body.className=  "lantern";
});
flb.addEventListener("click",function(){
    document.body.className = "flashlight";
})