// 
// 1-masala
// class Kitob {
//     constructor(name, author, sahifa) {
//         this.name = name
//         this.author = author
//         this.sahifa = sahifa
//     }


//     malumotBer() {
//         return `${this.name} nomli kitob ${this.author} tomonidan yozilgan bulib ${this.sahifa} sahifadan iborat`
//     }
// }

// const book = new Kitob("O'tkan kunlar", "Abdulla Qodiriy", 129)

// console.log(book.malumotBer());

// 2-masala
// class Kalkulyator {
//     #natija

//     constructor(number) {
//         this.#natija = number
//     }

//     qoshish(number) {
//         this.#natija += number
//     }

//     ayirish(number) {
//         this.#natija -= number
//     }

//     getValue() {
//         return this.#natija
//     }


// }

// const kalkulyator = new Kalkulyator(10)

// console.log(kalkulyator.son);

// kalkulyator.qoshish(20)

// kalkulyator.ayirish(4)

// console.log(kalkulyator.getValue());

// qo'shimcha

// class Bankaccount {
//     #balance

//     constructor(balance) {
//         this.#balance = balance
//     }


//     deposit(amount = 0) {
//         this.#balance += amount
//     }

//     withdraw(amount) {
//         this.#balance -= amount
//     }

//     getBalance() {
//         return this.#balance
//     }


// }

// const bank = new Bankaccount(100)
// bank.deposit(100)
// bank.withdraw(30)

// console.log(bank.getBalance());


// class Phone{
//     #battery

//     constructor(batery) {
//         this.#battery = batery
//     }

//     charge(percent = 0) {
//         this.#battery += percent
//     }

//     use(percent) {
//         this.#battery -= percent
//     }

//     getBaterry() {
//         return this.#battery
//     }
// }

// const phone = new Phone(50)
// phone.charge(40)
// phone.use(20)

// console.log(phone.getBaterry());

// class PasswordManager {
//     #password

//     constructor(pasword) {
//         this.#password = pasword

//     }

//     changePassword(newPasword) {
//         this.#password = newPasword
//     }

//     checkPassword(pasword) {
//         if (pasword === this.#password) {
//             return true
//         } else {
//             return false
//         }
//     }
// }

// const user = new PasswordManager(1111)

// user.changePassword(2009)

// console.log(user.checkPassword(2009));


// 3

// class Xodim {
//     constructor(name, oylik) {
//         this.name = name
//         this.oylik = oylik
//     }

// }

// class Menejer extends Xodim {
//     constructor(name, oylik, bonus) {
//         super(name, oylik)
//         this.bonus = bonus
//     }

//     umumiyDaromad() {
//         return this.oylik + this.bonus
//     }
// }

// const xodim = new Menejer("Temur", 12000, 5000)

// console.log(xodim.umumiyDaromad());

// class Animal {
//     constructor(name) {
//         this.name = name
//     }

//     speak() {
//         return "ovoz chiqarmoqda"        
//     }
// }

// class Dog extends Animal {
//     constructor(name, leg) {
//         super(name)
//         this.leg = leg
//     }

//     speak() {
//         return "vov-vov"
//     }

// }

// const dog = new Dog("rex", 2)

// console.log(dog.speak());

// console.log(dog);


// class Vehicle {
//     constructor(brend) {
//         this.brend = brend
//     }

//     getInfo() {
//         return this.brend
//     }

// }

// class Car extends Vehicle {
//     constructor(brend, model) {
//         super(brend)
//         this.model = model
//     }

//     getInfo() {
//         return `${this.brend} ${this.model}`
//     }
// }

// const car = new Car("BMW", 'M5')
// console.log(car.getInfo());



// 4
// class Shakl {
//     constructor(tomon) {
//         this.tomon = tomon
//     }

//     yuzaHisobla(){
//         return 0
//     }
// }

// class Kvadrat extends Shakl {


//     yuzaHisobla() {
//         return this.tomon ** 2
//     }

// }

// class Doira extends Shakl{

//     yuzaHisobla() {
//         return Math.sqrt(this.tomon / 3.14)
//     }
// }

// const doira = new Kvadrat(10)

// console.log(doira.yuzaHisobla());

// class Animal {
//     constructor(name) {
//         this.name = name
//     }

//     speak() {
//         return "ovoz chiqar"
//     }
// }

// class Dog extends Animal {
//     constructor(name) {
//         super(name)
//     }
//     speak() {
//         return "vov-vov"
//     }
// }

// class Cat extends Animal{
//     constructor(name) {
//         super(name)
//     }

//     speak() {
//         return 'Miyov', this.name
//     }
// }
// const cat = new Cat("mushu")
// console.log(cat.speak());


// class Employe{


//     calculateSalary() {
//         return 'maosh: 0' 
//     }
// }
// class Developer extends Employe {

//     calculateSalary() {
//         return "maosh: 5000"
//     }
// }

// class Manager extends Employe {
//     calculateSalary() {
//         return "maosh: 8000"
//     }

// }

// const dev = new Manager()
// console.log(dev.calculateSalary());

// class Animal{
//     speak() {
//         return "ovoz chiqar"
//     }
// }

// class Dog extends Animal {
//     speak() {
//         return "vov-vov"
//     }
// }

// class Cat extends Animal {
//     speak() {
//         return "miyov"
//     }
// }

// class Bird extends Animal{
//     speak() {
//         return "chir-chir"
//     }
// }

// const instances = [new Dog, new Cat, new Bird]

// instances.forEach((val) => {
//     console.log(val.speak());

// })

// 5
// class Avtomobil {

//     #yoqilginiTekshir() {
//         return "yoqilgi tekshirldi"
//     }

//     #motorniYoq() {
//         return "motor yoqildi"
//     }

//     yurish() {
//         return `${this.#yoqilginiTekshir()}, ${this.#motorniYoq()}, Mashina harakatlanmoqda`
//     }
// }

// const car = new Avtomobil()
// console.log(car.yurish());


// 6

// class Talaba {
//     constructor(ismi, yosh) {
//         this.ismi = ismi
//         this.yosh = yosh
//     }
// }

// class Guruh {

//     talabalar = []

//     constructor(GroupName) {
//         this.groupname = GroupName
//     }

//     talabaQosh(newObj) {
//         if (newObj !== null && typeof newObj === "object" && !Array.isArray(newObj)) {
//             this.talabalar.push(newObj)
//         } else {
//             return "noturi qiymat"
            
//         }
//     }
    
//     barchaTalabalar() {
//         this.talabalar.forEach((val) => {
//             console.log("o'quvchi ismi:", val.ismi, "oquvchi guruhi:", this.groupname, "oquvchi yoshi:", val.yosh);
//         })
//     }

// }
// const talaba = new Talaba("Temur", 16)
// const talaba2 = new Talaba("Asad", 26)


// const guruh = new Guruh("104")

// guruh.talabaQosh(talaba)
// guruh.talabaQosh(talaba2)


// guruh.barchaTalabalar()

