// selecting elemnts
var inputbox = document.getElementById("inputbox")
var result = document.getElementById("result")
var guesscount = document.getElementById("guesscount")
var notguess = 3
// generate random number from 1 to 5
 var randomnumber = Math.floor(Math.random()*10)+1 //1 to 10
 if(randomnumber>5)
 {
    randomnumber=randomnumber-5
 }
//  Even headler function
function checkthenumber()
{
    if(inputbox.value == randomnumber)
    {
        alert("you got it right,congrats!")
        result.textContent = "You are Right!" 
    }
    else
    {
        notguess=notguess-1
        if(notguess==0)
        {
            alert("You Lost,Generated Random number is : "+randomnumber)
        }
        guesscount.textContent = "available guess :" +notguess
        result.textContent = "You Are Wrong!"
    }
}