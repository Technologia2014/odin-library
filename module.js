//Factory functions
/*
function makeAddingFunction(firstNumber){

    return function returnedFunction(secondNumber){
        return firstNumber + secondNumber
    }
}


const add5 = makeAddingFunction(5);
console.log(add5(2));


const add8 = makeAddingFunction(8);
console.log(add8(2));

console.log(toFormattedDateString(date));
*/
//constructor
/*
function User(name){
    this.name = name;
    this.discordName = "@" + name
}
*/

//refactored into a factory
/*
function createUser(name){
    const discordName = "@" + name;
    const message = `This is the client's name: ${name}`;
    return {name, discordName, message};
}

console.log(createUser("Abena"));
console.log(createUser("Lettu"));
*/
/*
//Destructing
const obj =  { 
    a:1,
    b:2 
};
const { a, b } = obj


const array = [1,2,3,4,5];
/*
const zerothEle  = array[0];

const firstEle = array[1];

const [zerothEle, firstEle] = array;
*/

function createUser(name){
    const discordName = "@" + name;

    let reputation = 0;
    const getReputation = () => reputation;
    const giveReputation = () => { reputation++; }

    return { name, discordName, getReputation, giveReputation };
}

 const josh = createUser("josh");
 josh.giveReputation();
 josh.giveReputation();


 //logs { discordName: "@josh", reputation: 2}

 console.log({
    discordName: josh.discordName,
    reputation: josh.getReputation()
 });

 /*
 Variable scope
 CLosures
 Factory functions
 Private variables
 IIFEs and the module pattern
 Encapsulation
 */

 //Prototype inheritance with factories
 function createPlayer(name, level){
    const { getReputation, giveReputation } = createUser(name);

    const increaseLevel = () => { level++; };
    return { name, getReputation, giveReputation, increaseLevel }
 }