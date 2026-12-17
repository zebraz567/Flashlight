var dr=document.getElementById("dness");
document.addEventListener("mousemove", function(e){
dr.style.setProperty("--x",e.clientX+"px");
dr.style.setProperty("--y",e.clientY+"px");
});