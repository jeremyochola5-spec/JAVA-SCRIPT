// Arrow functions with parameters 
// example1
const greeting=(name)=>{
    console.log("Hallo "+name);
    
}
// call the function 
greeting("Jere")
greeting("mike")

// example 2
const mycounty=(county)=>{
    console.log("My county is  "+county);
    
}
// call the function 
mycounty("Nairobi")
mycounty("Mombasa")

// example 3
const addition=(num1,num2)=>{
    let answer=num1+num2
    console.log("The sum is "+answer);
    
}
// call the function 
addition(50,100)

const subtraction=(num1,num2)=>{
    let answer=num1-num2
    console.log("The difference is "+ answer);
    
}
// call the function 
subtraction(200,189)

const modulus=(num1,num2)=>{
    answer=num1%num2
    console.log("The modulus is"+answer);
    
}
// call the function 
modulus(2000,300)

const division=(num1,num2)=>{
    answer=num1/num2
    console.log("The quotient is "+answer);
    
}
// call the function
division(500,200)

const checktraffic=(light)=>{
    if (light=="green"){
        console.log("GO");
        
    }
    else if(light=="orange"){
        console.log("Get ready");
        
    }
    else if(light=="red"){
        console.log("stop");
        
    }
    else{
        console.log("invalid");
        
    }
}
// call the function 
checktraffic("orange")
