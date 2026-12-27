import readline from 'readline-sync'
readline.keyInSelect


const getCustomerChoice = function(){
    const menuOptions = ['Create Customer','Show Customers','Deposit','Withdraw','Search Customer','Close Account','Show Statistics']
    const customerChoice = readline.keyInSelect(menuOptions, 'Please choose one of the follow:',{
        cancel: 'Exit'
    })

    return customerChoice +1
}


export { getCustomerChoice }