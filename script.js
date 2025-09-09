// Question 1 Find Grades
let marks = 31;
switch (true) {
    case (marks >= 1 && marks <= 10 ):
        console.log("E");
        break;
    case (marks >= 11 && marks <=20 ):
        console.log("D");
        break;
    case (marks >= 20 && marks <=30 ):
        console.log("C");
        break;
    case (marks >= 30 && marks <=40 ):
        console.log("B");
        break;
    case (marks >= 40 && marks <=50 ):
        console.log("A");
        break;

    default:
        console.log("Invalid Input");
        break;
}

// Question 2 Get Value

function getValue(value){
    switch(value.toUpperCase()){
        case "P" :
            return "Prepbytes";
        case "Z" :
            return "Zenith";
        case "E" :
            return "Expert Coder";
        case "D" :
            return "Data structure";
        default:
            return "Invalid";
    }
    // if(value === "p" || value === "P") return "PrepBytes";
    // else if(value === "Z" || value === "z") return "Zenith";
    // else if(value === "E" || value === "e") return "Expert Coder";
    // else if(value === "d" || value === "D") return "Data Structure";
    // return "Invalid";
}
console.log(`Question-2: ${getValue("d")}`);

//Question-3 Max Out of Three

function Max_out_of_three(a,b,c){
    if(a===b && b===c) return -1;
    // return Math.max(a,b,c)
    return (a>b && a>c) ? a : (b>c && b>a) ? b : (c>a && c>b) ? c : -1;
}
console.log(`Question-3: ${Max_out_of_three(5,6,5)}`);

//Question-4 Second Smallest

function find2ndSmallest(x,y,z){
    if(x>=y && x<=z) return x;
    else if(x>=z && x<=y) return x;

    else if(y>=x && y<=z) return y;
    else if(y>=z && y<=x) return y;

    else if(z>=y && z<=x) return z;
    else if(z>=x && z<=y) return z;

    else return -1;
}
console.log(`Question-4: ${find2ndSmallest(5,4,5)}`);

//Question-5 Check Traingle Acute or Obtuse

function Traingle_Check(a,b,c){
    if((a+b+c !== 180) || a<=0 || b<=0 || c<=0) return "Invalid Traingle";

    if(a>90 || b>90 || c>90) return "Obtuse";
    else if(a == 90 || b==90 || c==90) return "Right Angle";
    else return "Acute";
}
console.log(`Question-5: ${Traingle_Check(20,100,60)}`);
