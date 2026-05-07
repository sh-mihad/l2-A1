type StringOrNumber = string | number;
interface Book {
    title:string;
    author:string;
    publishedYear:number;
}

function filterEvenNumbers(numArr:number[]):number[]{
    const evenNumArr = numArr.filter(num=>num % 2 === 0)
    return evenNumArr;
}

function reverseString (str:string):string{
    const reverseString = str.split('').reverse().join('')
    return reverseString;
}

function checkType(value:StringOrNumber):string{
    if(typeof value === "number"){
        return "Number"
    }else{
        return "String"
    }
}

function getProperty<T>(obj:T,key: keyof T){
  return obj[key]
}

function toggleReadStatus(bookObj:Book):Book & {isRead:boolean}{
   return {...bookObj,isRead:true}
}

class Person {
    name:string;
    age:number
    constructor(name:string, age:number){
        this.name = name;
        this.age = age
    }
}

class Student extends Person {
    grade:string;
    constructor(name:string,age:number,grade:string){
        super(name,age)
        this.grade = grade
    }
    getDetails(){
        return `Name:${this.name}, Age: ${this.age}, Grade:${this.grade}`
    }
}

function getIntersection(numArr1:number[],numArr2:number[]):number[]{
  const duplicateNumArr = numArr1.filter(number=>numArr2.includes(number))
  return duplicateNumArr
}


