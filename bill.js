//რესტორნის ანგარიშის გაყოფა
const billText = "125"
const bill = Number(billText)

console.log(bill, typeof bill)

const friends = 4
const remainder = bill % friends
const share= Math.floor(bill / friends)


console.log("ნაშთი:", remainder)
console.log("თითოეულის წილი:", share)

const isEvenFriends = friends % 2 === 0
console.log("მეგობრების რაოდენობა ლუწია?", isEvenFriends)

const isFourFriends = friends === 4
console.log("4 მეგობარია?", isFourFriends)

const wallet = 50
const canPay = wallet >= share && bill > 0
console.log("შეუძლია გადახდა?", canPay)

console.log(Number("ten"))
// აჩვენებს NaN-ს (NotaNumber), რადგან "ten" ასოებით დაწერილი ტექსტია და რიცხვად ვერ გადაიქცევა