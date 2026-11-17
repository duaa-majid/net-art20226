
 // Select HTML elements
const heading = document.querySelector("#heading");
const description = document.querySelector("#description");
const details = document.querySelector("#details");
const button = document.querySelector("#myButton");
const label = document.querySelector("#label");
const footer = document.querySelector("#footer");

// Variables
let isTransformed = false;
let clickCount = 0;

// Function that returns a message
function getClickMessage(count) {
    return "You have revealed the hidden identity " + count + " time(s).";
}

// Function that changes the identity of the webpage
function changeIdentity() {

    console.log("The identity transformation button was clicked!");

    if (isTransformed === false) {

        // Count each time the hidden identity is revealed
        clickCount = clickCount + 1;

        // Change the text
        heading.innerHTML = "The Unfiltered Version.";
        description.innerHTML = "Messy. Imaginative. Unpredictable. There is more to a person than what they choose to show the world.";

        details.innerHTML = "<p>STATUS: UNRESTRICTED</p>" +
            "<p>PERSONALITY: LOUD AND EXPRESSIVE</p>" +
            "<p>CREATIVITY: NO LIMITS</p>";

        label.innerHTML = "BEHIND THE SCENES / 002";

        // Change multiple styles at once
        document.body.style.cssText =
            "background-color: #19142e; color: #ffffff; font-family: Georgia, serif;";

        heading.style.cssText =
            "font-size: 65px; color: #ff8fab; font-style: italic;";

        description.style.cssText =
            "font-size: 22px; line-height: 1.8; color: #e5c8f0;";

        details.style.cssText =
            "margin-top: 40px; border-top: 2px solid #ff8fab; padding-top: 15px; font-size: 14px; color: #ffcfdf; line-height: 2.5;";

        label.style.cssText =
            "font-size: 12px; letter-spacing: 4px; color: #ff8fab;";

        button.style.cssText =
            "margin-top: 30px; padding: 15px 25px; background-color: #ff8fab; color: #19142e; border: none; cursor: pointer; font-size: 14px;";

        footer.style.cssText =
            "margin-top: 70px; font-size: 13px; color: #ff8fab;";

        button.innerHTML = "Return to the Surface ←";

        // Display the number of times the identity was revealed
        footer.innerHTML = getClickMessage(clickCount);

        isTransformed = true;

    } else {

        // Return the webpage to its original identity
        heading.innerHTML = "The Perfect Image.";
        description.innerHTML = "Organized. Professional. Predictable. Everything is exactly where it should be.";

        details.innerHTML = "<p>STATUS: AVAILABLE</p>" +
            "<p>PERSONALITY: RESERVED</p>" +
            "<p>CREATIVITY: WITHIN LIMITS</p>";

        label.innerHTML = "PERSONAL PROFILE / 001";

        // Reset the original styles
        document.body.style.cssText = "";
        heading.style.cssText = "";
        description.style.cssText = "";
        details.style.cssText = "";
        label.style.cssText = "";
        button.style.cssText = "";
        footer.style.cssText = "";

        button.innerHTML = "Look Closer →";
        footer.innerHTML = "There is always more beneath the surface.";

        isTransformed = false;
    }
}

// Event listener: wait for the user to click
button.addEventListener("click", changeIdentity);