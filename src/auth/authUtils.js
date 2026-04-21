export function processRegistration(formData) {
  const { name, email, phone, age, bloodGroup, weight, password } = formData;
  const errors = [];

  // 1. STRINGS — name formatting
  const formattedName = name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();

  // 2. STRINGS — email validation + lowercase + extract username
  const emailLower = email.toLowerCase();
  if (!emailLower.includes('@')) errors.push("Email must contain @");
  const atIndex = emailLower.indexOf('@');
  const username = emailLower.slice(0, atIndex);

  // 3. STRINGS — replacing spaces in name
  const nameSlug = name.toLowerCase().replace(' ', '-');

  // 4. NUMBERS — convert weight string to number
  const weightKg = Number(weight);
  if (!weightKg || weightKg <= 0) errors.push("Enter a valid weight");

  // 5. MATH — kg to lbs conversion + rounding
  const weightLbs = Math.round(weightKg * 2.2);

  // 6. NUMBERS — age validation
  const patientAge = parseInt(age);
  if (!patientAge || patientAge < 1 || patientAge > 120) errors.push("Enter a valid age");

  // 7. STRINGS — phone length check
  if (phone.length !== 11) errors.push("Phone must be 11 digits");

  // 8. PASSWORD — length check
  if (password.length < 8) errors.push("Password must be at least 8 characters");

  // 9. ARRAYS + FOR LOOP + FLAG + BREAK — weak password check
  const weakPasswords = ["password", "12345678", "admin123", "pakistan", "doctor123"];
  let isStrong = true;
  for (let i = 0; i < weakPasswords.length; i++) {
    if (password === weakPasswords[i]) {
      isStrong = false;
      break;
    }
  }
  if (!isStrong) errors.push("Password is too weak — choose a stronger one");

  // 10. BLOOD GROUP — array check using nested conditions
  const validBloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
  let validBlood = false;
  for (let i = 0; i < validBloodGroups.length; i++) {
    if (bloodGroup === validBloodGroups[i]) {
      validBlood = true;
      break;
    }
  }
  if (!validBlood) errors.push("Select a valid blood group");

  // Return errors if any
  if (errors.length > 0) return { success: false, errors };

  // 11. DATE — get current date and format it
  const now = new Date();
  const months = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
  ];
  const day = now.getDate();
  const month = months[now.getMonth()];
  const year = now.getFullYear();
  const dateJoined = `${month} ${day}, ${year}`;

  // 12. RANDOM — generate patient ID
  const patientId = Math.floor(Math.random() * 900000) + 100000;

  // 13. MATH — decimal control for BMI
  const heightM = 1.70; // default height for BMI demo
  const bmi = parseFloat((weightKg / (heightM * heightM)).toFixed(1));

  // 14. BUILD patient object — ES6 shorthand
  const patientData = {
    id: patientId,
    name: formattedName,
    username,
    nameSlug,
    email: emailLower,
    phone,
    age: patientAge,
    bloodGroup,
    weightKg,
    weightLbs,
    bmi,
    dateJoined,
  };

  // 15. LOCALSTORAGE — stringify and save
  localStorage.setItem('meditrack_user', JSON.stringify(patientData));

  return { success: true, data: patientData };
}