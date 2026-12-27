import readline from 'readline-sync';
readline.question;
readline.keyIn;


const createCustomerId = function(){
    let id = 0;
    return () => ++id;
}

const askNonEmptyName = function(
    query='Please enter your full name: ', 
    errorMessage='Invalid name. Name must be text. Try again.'
){
    while (true){
        const customerName = readline.question(query).trim();
        
        if (customerName) return customerName;

        console.log(errorMessage);
    }
}

const getAccountType = function(){
    const accountTypes = ['Regular','Premium','Student']
    const accountType = readline.keyInSelect(accountTypes, "Please enter your account's type: ",{cancel: false})

    if (accountType +1 === 1){
        return 'Regular'
    }
    else if (accountType +1 === 2){
        return 'Premium'
    }
    else if (accountType +1 === 3){
        return 'Student'
    }
    else return "Account's type must be one of the options only."
}

const cId = createCustomerId();

const createCustomer = function(){
    let customerFullName = askNonEmptyName();
    let customerAccountType = getAccountType();
    let customerBalance = 0;
    let customerIsActive = true;

    const newCustomer = {
        id: cId(),
        fullName: customerFullName,
        accountType: customerAccountType,
        balance: customerBalance,
        isActive: customerIsActive
    };

    console.log('Customer created successfully')
    return newCustomer
}

export {createCustomer};