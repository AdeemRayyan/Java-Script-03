                    //user input and conditional statement

//Q1. write a program to take city name as input from user.if user enters karachi welcome the user like this "welcome to city of lights"

var userInput = prompt("Enter the name of your city");

if(userInput == "karachi"){

    alert("Welcome to the city of lights");

}

//Q2. write a program to take gender as a input from user if the user is male give the message "Good morning sir" if user is female then give the message "Good morning Ma'am"

var userGender = prompt("Enter your Gender");

if(userGender == "male"){

    alert("Good Morning Sir");
}

if(userGender == "female"){

    alert("Good Morning Ma'am");
}

//Q3.Road traffic signal input

var signalColor = prompt("Enter The Color Of Loight");

if(signalColor == "red"){

    alert("Must Stop");
}

if(signalColor == "green"){

    alert("Move now");
}

if(signalColor == "yellow"){

    alert("Ready To Move");
}

//Q4. write a program to take input remaining fuel in car(in liters) from users.if the cureent fuel is less than
//0.25liters show the message "Please refill the fuel in your car"

var fuelInput = prompt("How much fuel is in your car? \nEnter in liters");

if(fuelInput == "0.25 liters"){

    alert("Please refill the fuel in your car")
}

else{
    alert("Your fuel is sufficent")
}


//Q5. 


//A.
var a = 4;

if (++a === 5) {
    alert("given condition for variable a is true");
}    

//Alert appears

//B.
var b = 82;

if (b++ === 83) {
    alert("given condition for variable b is true");
}  

//Alert does not appear


//C.
var c = 12;

if (c++ === 13) {
    alert("condition 1 is true");
}

//Alert does not appear

if (c === 13) {
    alert("condition 2 is true");
}

//Alert does not appear

if (++c < 14) {
    alert("condition 3 is true");
}

//Alert appears


if (c === 14) {
    alert("condition 4 is true");
}

//Alert does not appear

//d.

var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;

if (totalCost === laborCost + materialCost) {
    alert("The cost equals to " + totalCost);
}

//Total cost is equals to 22000

//E.

if (true) {
    alert("True")
}

if (false) {
    alert("false")
}

//true alert appears, false alert does not apperas.

//F.

if("car" < "cat"){
    alert("car is smaller than cat");
}

//alert appears

//Q6.students marksheet

document.write("<h1>Marks Sheet</h1> <br>")
document.write("Total Marks : 300 <br>");
var marks1 = +prompt("Enter your Marks obtained in first subject");
var marks2 = +prompt("Enter your Marks obtained in second subject");
var marks3 = +prompt("Enter your Marks obtained in third subject");

document.write( "Marks Obtained : " + (marks1+marks2+marks3) + "<br>");

var obtainedMarks = marks1+marks2+marks3

var percentage = obtainedMarks/300*100

if(percentage >= 80){
    document.write("Percentage : "  +percentage + "%" + "<br>");
    document.write("Grade : A-one" + "<br>")
    document.write("Remarks : Excellent" + "<br>")
}

if(percentage >= 70 && percentage < 80){
    document.write("Percentage : "  +percentage + "%" + "<br>");
    document.write("Grade : A" + "<br>")
    document.write("Remarks : Excellent" + "<br>")
}

if(percentage >= 60 && percentage < 70){
    document.write("Percentage : "  +percentage + "%" + "<br>");
    document.write("Grade : B" + "<br>")
    document.write("Remarks : You need to improve" + "<br>")
}

if(percentage < 60){
    document.write("Percentage : "  +percentage + "%" + "<br>");
    document.write("Grade : Fail" + "<br>")
    document.write("Remarks : Sorry" + "<br>")
}

//Q7.Guess game

var secretNumber = 5
var userNumber = +prompt("The Guess Game\nGuess the secret number between 1 to 10");

if(userNumber == 5){
    alert("Bingo! Correct Answer")
}

if(userNumber+1 == secretNumber){
    alert("Close enough to the correct answer")
}

//Q8.Program to check the number given by user is divisible by 3

var userNumber = prompt("Enter Your Number")

if(userNumber == userNumber/3){
    alert("Your number is divisible by 3")
}

//Q9.Program to check whether given number is even or odd

var num_1 = +prompt("Enter your number");

if(num_1%2 == 0){
    alert("Even number")
}

else{
    alert("Odd number")
}

//Q10.write a program that takes temperature as input and show a message

var temperature = +prompt("Enter the temperature");

if(temperature>=40){
    alert("It's too hot outside");
}

if(temperature>=30 && temperature<40){
    alert("The weather today is normal");
}

if(temperature>=20 && temperature<30){
    alert("Today's weather is cool");
}

if(temperature >=10 && temperature<20){
    alert("OMG! Today's weather is cool");
}

//Q11.Calculator

var num$1 = +prompt("Enter your first number");
var num$2 = +prompt("Enter your secnd number");
var operator = prompt("Enter the operator");

if(operator == "+"){
    alert(num$1+num$2)
}

if(operator == "-"){
    alert(num$1-num$2)
}

if(operator == "*"){
    alert(num$1*num$2)
}

if(operator == "/"){
    alert(num$1/num$2)
}

if(operator == "%"){
    alert(num$1%num$2)
}

                //Math Expressions

//Q1.write a program to take a number in a variable,do the required arithmetic operation to display the following result in your browser

var a = +prompt("Enter the number")

document.write("Result: <br>" + "The value of a is: " + a +"<br><br>");

document.write("The value of ++a is:" + ++a + "<br>" + "Now The value of a is: " +a +"<br><br>");
document.write("The value of a++ is:" + a++ + "<br>" + "Now The value of a is: " +a +"<br><br>");

document.write("The value of --a is:" + --a + "<br>" + "Now The value of a is: " +a +"<br><br>");
document.write("The value of a-- is:" + a-- + "<br>" + "Now The value of a is: " +a +"<br><br>");

//Q2.

var a = 2, b = 1;

var result = --a - --b + ++b + b--;

document.write("A is: 1 <br>");
document.write("B is : 0 <br>");
document.write("Result : 3 <br>");

//Q3.Write a program that takes input a name from user  & greet te user

var userName = prompt("Enter your name")

alert("Welcome to my website " + userName)

//Q5.program to take number as input from user and show multiplication tabel of it

var num = +prompt("Enter the number",5)

document.write(num + " * 1 = " + num * 1 + "<br>");
document.write(num + " * 2 = " + num * 2 + "<br>");
document.write(num + " * 3 = " + num * 3 + "<br>");
document.write(num + " * 4 = " + num * 4 + "<br>");
document.write(num + " * 5 = " + num * 5 + "<br>");
document.write(num + " * 6 = " + num * 6 + "<br>");
document.write(num + " * 7 = " + num * 7 + "<br>");
document.write(num + " * 8 = " + num * 8 + "<br>");
document.write(num + " * 9 = " + num * 9 + "<br>");
document.write(num + " * 10 = " + num * 10 + "<br>");

//Q6.user tabel

var subjectName1 = prompt("Enter the first subject name");
var subjectName2 = prompt("Enter the second subject name");
var subjectName3 = prompt("Enter the third subject name");

var obtainedMarks1 = +prompt("Enter marks obtained in first subject");
var obtainedMarks2 = +prompt("Enter marks obtained in second subject");
var obtainedMarks3 = +prompt("Enter marks obtained in third subject");

var totalmarks = obtainedMarks1 + obtainedMarks2 + obtainedMarks3;
var percentage = totalmarks / 300 * 100;


document.write("<table border='1'>");

document.write("<tr>");
document.write("<th>Subject</th>");
document.write("<th>Total Marks</th>");
document.write("<th>Obtained Marks</th>");
document.write("<th>Percentage</th>");
document.write("</tr>");

document.write("<tr>");
document.write("<td>" + subjectName1 + "</td>");
document.write("<td>100</td>");
document.write("<td>" + obtainedMarks1 + "</td>");
document.write("<td>" + percentage+ "%</td>");
document.write("</tr>");

document.write("<tr>");
document.write("<td>" + subjectName2 + "</td>");
document.write("<td>100</td>");
document.write("<td>" + obtainedMarks2 + "</td>");
document.write("<td>" + percentage + "%</td>");
document.write("</tr>");

document.write("<tr>");
document.write("<td>" + subjectName3 + "</td>");
document.write("<td>100</td>");
document.write("<td>" + obtainedMarks3 + "</td>");
document.write("<td>" + percentage + "%</td>");
document.write("</tr>");

document.write("<tr>");
document.write("<th>Total</th>");
document.write("<th>300</th>");
document.write("<th>" + totalmarks + "</th>");
document.write("<th>" + percentage + "%</th>");
document.write("</tr>");

document.write("</table>");