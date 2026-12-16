// 6. რიცხვის გამოკვლევა `%`-ით
const n = 84;

const isEven = n % 2 === 0;
const isOdd = n % 2 !== 0;
const divBy3 = n % 3 === 0;
const divBy5 = n % 5 === 0;
const divBy3and5 = n % 3 === 0 && n % 5 === 0;
const lastDigit = n % 10;

console.log(isEven);
console.log(isOdd);
console.log(divBy3);
console.log(divBy5);
console.log(divBy3and5);
console.log(lastDigit);


// 7. დროის გადაყვანა
const totalMinutes = 135;
const hours = (totalMinutes - (totalMinutes % 60)) / 60;
const minutes = totalMinutes % 60;

console.log(`${hours} სთ ${minutes} წთ`); // "2 სთ 15 წთ"


// 8. ჭეშმარიტობის ცხრილი: ბიბლიოთეკა
// 1. canBorrow (hasCard && !hasDebt)
console.log(true && !true);    // false
console.log(true && !false);   // true
console.log(false && !false);  // false
console.log(false && !true);   // false

// 2. canEnter (hasTicket || isVIP)
console.log(true || false);    // true
console.log(true || true);     // true
console.log(false || true);    // true
console.log(false || false);   // false


// 9. ფრჩხილები და პრიორიტეტი ლოგიკაში
// ა) canWatch — 4 შემთხვევა
let age = 16;
let hasParent = true;
let isBlocked = false;
console.log((age >= 18 || hasParent) && !isBlocked); // true

age = 16;
hasParent = true;
isBlocked = true;
console.log((age >= 18 || hasParent) && !isBlocked); // false

age = 20;
hasParent = false;
isBlocked = false;
console.log((age >= 18 || hasParent) && !isBlocked); // true

age = 15;
hasParent = false;
isBlocked = false;
console.log((age >= 18 || hasParent) && !isBlocked); // false

// ბ) 4 ლოგიკური გამოსახულება
console.log(true || false && false);   // true
console.log((true || false) && false); // false
console.log(!true || true);            // true
console.log(!(true || true));          // false


// 10. მინი პროექტი: cinema.js
// მონაცემები
const cinemaAge = 15;
const isStudent = true;
const hasCoupon = false;
const tickets = 7;
const TICKET_PRICE = 8;
const GROUP_SIZE = 3;

// ვარაუდი: isAdult იქნება false, რადგან ასაკი 15-ია (18-ზე ნაკლებია).
const isAdult = cinemaAge >= 18;

// ვარაუდი: studentDiscount იქნება true, რადგან სტუდენტია და კუპონი არ აქვს.
const studentDiscount = isStudent && !hasCoupon;

// ვარაუდი: freeSnack იქნება false, რადგან 12-ზე პატარა არ არის და კუპონიც არ აქვს.
const freeSnack = cinemaAge < 12 || hasCoupon;

const ticketsCost = tickets * TICKET_PRICE;
const leftoverTickets = tickets % GROUP_SIZE;

// ვარაუდი: 7 ბილეთიდან 3-კაციანი 2 სრული ჯგუფი გამოვა (6 ბილეთი) და 1 ბილეთი დარჩება.
const fullGroups = (tickets - (tickets % GROUP_SIZE)) / GROUP_SIZE;

console.log("isAdult:", isAdult);
console.log("studentDiscount:", studentDiscount);
console.log("freeSnack:", freeSnack);
console.log("ticketsCost:", ticketsCost);
console.log("leftoverTickets:", leftoverTickets);
console.log("fullGroups:", fullGroups);

console.log(`ჯგუფები: ${fullGroups}, დარჩა: ${leftoverTickets}`);