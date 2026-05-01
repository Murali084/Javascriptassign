function numType(num){
    if(num>0)
        console.log("+ve no " , num);
    else if (num<0)
        console.log("-ve no " , num);
    else 
        console.log("Value is 0 " ,num); 

}

let num =10
numType(num)
num=0
numType(num)
num=-10
numType(num)