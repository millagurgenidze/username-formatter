
// 1. Ask for the first name
const firstNameRaw = prompt('Enter your first name:');

console.log(`Entered: [${firstNameRaw}]`);

// 2. Clean the first name
const firstNameClean = firstNameRaw.trim().toLowerCase();

console.log(`Cleaned: [${firstNameClean}]`);

// 3. Capitalize the first letter
const firstName = firstNameClean[0].toUpperCase() + firstNameClean.slice(1);

console.log(`First name: ${firstName}`);

// 4. Ask for the last name
const lastNameRaw = prompt('Enter your last name:');

const lastNameClean = lastNameRaw.trim().toLowerCase();

const lastName = lastNameClean[0].toUpperCase() + lastNameClean.slice(1);

console.log(`Full name: ${firstName} ${lastName}`);

// 5. Create username and initials
const username = `${firstNameClean}.${lastNameClean}`;

const initials = `${firstName[0]}.${lastName[0]}.`;

console.log(`Username: ${username} (${username.length} characters)`);

console.log(`Initials: ${initials}`);

// 6. Welcome message
alert(`Hello, ${firstName} ${lastName}!
Your username is: ${username}`);
