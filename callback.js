// function fun1(fun2){
//     console.log("This is function 1");
//     fun2();
// }
// function fun2(){
//     console.log("This is funcion 2");
// }
// fun1(fun2);

function getuserdetails(id,getsubjects){
    console.log("Fetching user Details by given UserID",id);
    getsubjects(12,marks);
}
function getsubjects(id,marks){
    console.log("fetching Subjects to get subject with id ",id);
    marks("en-1");
}
function marks(id){
    console.log("fetching marks for subject with id ",id);
}
getuserdetails(13,getsubjects);