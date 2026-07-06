// 1. Grab the HTML elements we want to change
const profileImg = document.getElementById('profile-img');
const nameText = document.getElementById('name');
const emailText = document.getElementById('email');
const nextBtn = document.getElementById('next-btn');
const card = document.querySelector('.card'); // <-- We need to grab the card to change its border!

async function getRandomUser() {
    nameText.innerText = "Loading...";

    try {
        const response = await fetch('https://randomuser.me/api/');
        const data = await response.json();
        
        // 2. Extract the user details (Notice we added gender!)
        const user = data.results[0];
        const fullName = `${user.name.first} ${user.name.last}`;
        const email = user.email;
        const picture = user.picture.large;
        const gender = user.gender; // <-- Grabbing the gender from the API

        // 3. Shove this new data into our HTML elements
        nameText.innerText = fullName;
        emailText.innerText = email;
        profileImg.src = picture;

        // 4. THE NEW LOGIC: Change styles based on gender
        
        // First, clear any old themes from the previous click
        card.classList.remove('male-theme', 'female-theme');
        
        // Next, apply the new theme using If/Else
        if (gender === 'male') {
            card.classList.add('male-theme');
        } else {
            card.classList.add('female-theme');
        }

    } catch (error) {
        nameText.innerText = "Error loading user";
        console.error("Something went wrong:", error);
    }
}

getRandomUser();
nextBtn.addEventListener('click', getRandomUser);