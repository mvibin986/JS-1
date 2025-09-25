let num1 = "95";
console.log(num1);

let a = Number(num1);


let Grade;
switch(true){
    case (a>=90):
        Grade="A";
        break;
    case (a>=75):
        Grade="B";
        break;
    case (a>=50):
        Grade="C";
        break;
    default:
        Grade="Fail"
        
    
}
console.log(Grade);