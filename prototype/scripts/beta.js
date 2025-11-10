function getUserInput() {
    let input = document.getElementById("userInput").value; // Get input from text field

    let attempts = 0; // Track number of attempts

    while((!input || input.trim() === "")&& attempts <3){ // Allow up to 3 attempts
        if( attempts >0){
            alert("Sorry, please try again."); // Alert on subsequent attempts

        }
        input = prompt("Enter whatever you want: "); // Prompt user for input
        attempts++; 

        if(input === null){
            return; // Exits the entire function
        }

    }
    if (input && input.trim() !== "") { // Valid input
        document.getElementById("output").textContent = "You entered: " + input;
    }

    else{   // Too many invalid attempts
        alert("Sorry, too many attempts."); 
    }

}
