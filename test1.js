let num1 = "45";
console.log(num1);

let a = Number(num1);
console.log(a);

let Grade;
switch(a){
    case a>=90:
        Grade="A";
        break;
    case a>=75:
        Grade="B";
        break;
    case a>=50:
        Grade="C";
        break;
    default:
        Grade="Fail"
        
    
}
console.log(Grade);