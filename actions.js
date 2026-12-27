import readline from 'readline-sync'
import { print } from "./fanan.js";


const customersList = [];

const addCustomer = function (customer) {
    customersList.push(customer);
}

const showAllCustomers = function () {
    print(customersList);
}

const deposit = function (customerId, amount) {
    if (amount <= 0) {
        console.log('error: amount cannot be negative');
        return false
    }

    const customer = customersList.find(cust => cust.id === customerId)

    if (customer) {
        customer.balance += amount;
        print('Deposit completed successfully');
        return true;
    }

    console.log('Customer not found');
    return false
}

const withdraw = function (customerId, amount) {
    if (amount <= 0) {
        print('error: amount cannot be negative');
        return false;
    }

    let customer;

    for (customer of customersList) {
        if (customerId === customer.id || customerId === customer.fullName) {
            if (amount > customer.balance) {
                print('Withdraw failed: insufficient balance');
                return false;
            }
            else {
                customer.balance -= amount;
                print('Withdraw completed successfully');
                return true;
            }
        }
    }
    print('The customer is not found');
    return false;
}

const searchCustomer = function () {
    let customer;

    const searchOptions = ['Name', 'ID']

    const searchChoice = readline.keyInSelect(searchOptions, 'How do you want to search? ', {
        cancel: false
    })

    if (searchChoice + 1 === 1) {

        const name = readline.question('Enter name: ').toLowerCase();

        customer = customersList.find(cust => cust.fullName.toLowerCase() === name);
    }

    else if (searchChoice + 1 === 2) {
        const id = readline.questionInt('Enter ID: ');

        customer = customersList.find(cust => cust.id === id);
    }

    if (!customer) {
        return 'The requested customer is not defined'
    }
    return customer
}

const closeAccount = function (id) {
    const customer = customersList.find(cust => cust.id == id)
    customer.isActive = false
    print("Account closed successfully")
}

const showStatistics = function () {
    const activeAccounts = customersList.filter(cust => cust.isActive === true);
    const totalMoney = customersList.reduce((prev, current) => prev.balance += current.balance);
    const highestBalance = customersList.reduce((richest,account) => {
        return account.balance > richest.balance ? account: richest
    });

    const statistics = `
===== Statistics =====
Total Customers: ${customersList.length}
Active Accounts: ${activeAccounts.length}
Total Money: ${totalMoney}
Average Balance: ${totalMoney / customersList.length}
Highest Balance: ${highestBalance}
`
return statistics
}



export {
    addCustomer,
    showAllCustomers,
    deposit,
    withdraw,
    searchCustomer,
    closeAccount,
    showStatistics
};

