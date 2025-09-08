// creating the function 'change'
function change()
{
    Width = window.innerWidth;
    document.getElementById("size").innerHTML= "width " + Width + " px";




}
// calling a function name 'change'
window.onload = change
window.onresize = change 
