
/* ========================================
   WEEK 10: TIME-BASED GREETING
======================================== */

let userName = prompt("What is your name?");

let currentHour = new Date().getHours();

if (currentHour < 12) {

    console.log("Good morning, " + userName + "!");

} else if (currentHour < 18) {

    console.log("Good afternoon, " + userName + "!");

} else {

    console.log("Good evening, " + userName + "!");

}


/* ========================================
   WEEK 10: AGE AND DAYS LIVED
======================================== */

let birthYear = Number(prompt("What year were you born?"));

let currentYear = new Date().getFullYear();

let age = currentYear - birthYear;

let daysLived = age * 365;

console.log(
    "You have lived for approximately " + daysLived + " days!"
);

if (age >= 18) {

    console.log("You are an adult.");

} else {

    console.log("You are a minor.");

}


/* ========================================
   WEEK 11: DARK MODE TOGGLE
======================================== */

let themeButton = document.querySelector("#theme-toggle");

if (themeButton) {

    themeButton.addEventListener("click", function() {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {

            themeButton.textContent = "Light Mode";

        } else {

            themeButton.textContent = "Dark Mode";

        }

    });

}


/* ========================================
   WEEK 12: ARRAYS AND LOOPS
   STEP 1: HOBBY LIST
======================================== */

// Create an array containing my interests

const interests = [
    "Photography",
    "Playing Guitar",
    "Traveling",
    "Learning New Technologies",
    "Making Content"
];


// Find the HTML container

const listContainer = document.getElementById("hobby-list");


// Check if the container exists

if (listContainer) {

    // Create an unordered list

    const ul = document.createElement("ul");


    // Use a for loop to display each interest

    for (let i = 0; i < interests.length; i++) {

        const li = document.createElement("li");

        li.textContent = interests[i];

        ul.appendChild(li);

    }


    // Display the list on the website

    listContainer.appendChild(ul);

}


/* ========================================
   WEEK 12: FIVE-PHOTO IMAGE GALLERY
======================================== */

// Create an array containing five images

const images = [
    "first.jpg",
    "second.jpg",
    "third.jpg",
    "fourth.jpg",
    "fifth.jpg"
];


// Start from the first image

let currentIndex = 0;


// Find the gallery HTML elements

const galleryImage = document.getElementById("gallery-image");

const nextButton = document.getElementById("next-photo");

const photoCounter = document.getElementById("photo-counter");


/* ========================================
   WEEK 13: TWO-ARRAY PARALLEL SYNC

   Array 1: images
   Array 2: hobbies

   Both arrays use the same currentIndex.
======================================== */

// Create an array containing five descriptions

const hobbies = [

    "A special moment that represents my memories and experiences.",

    "Exploring new places and discovering different perspectives.",

    "Enjoying creativity and capturing meaningful moments.",

    "Learning, growing, and experiencing something new.",

    "Creating memories and sharing my journey with the world."

];


// Find the description HTML element

const photoDescription =
    document.getElementById("photo-description");


// Check that all gallery elements exist

if (
    galleryImage &&
    nextButton &&
    photoCounter &&
    photoDescription
) {

    // Function to display the current image and description

    function showPhoto() {

        // Display the current image

        galleryImage.src = images[currentIndex];


        // Update the image description

        galleryImage.alt =
            "My gallery photo " + (currentIndex + 1);


        // Display the matching description

        photoDescription.textContent =
            hobbies[currentIndex];


        // Update the photo counter

        photoCounter.textContent =
            "Photo " + (currentIndex + 1) +
            " of " + images.length;

    }


    // Add a click event listener to the Next Photo button

    nextButton.addEventListener("click", function() {

        // Move to the next image

        currentIndex++;


        // Return to the first image after the last image

        if (currentIndex >= images.length) {

            currentIndex = 0;

        }


        // Update image, description, and counter

        showPhoto();

    });


    // Check if an image cannot be loaded

    galleryImage.addEventListener("error", function() {

        console.error(
            "Image could not be loaded: " +
            images[currentIndex]
        );

    });


    // Display the first image when the page loads

    showPhoto();

}
