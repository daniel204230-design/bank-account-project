import readline from 'readline-sync'
import { getCustomerChoice } from './menu.js'
import { print, input } from './fanan.js'
import { addCustomer,showAllCustomers,deposit,withdraw,searchCustomer,closeAccount,showStatistics} from './actions.js'
import { createCustomer } from './create_customer.js'



const main = function(){
    while (true){
        const customerChoice = getCustomerChoice()
        
        if (customerChoice === 1){
            const newCustomer = createCustomer()
            addCustomer(newCustomer)

        }
        else if (customerChoice === 2){
            showAllCustomers()
        }
        else if (customerChoice === 3){
            const id = Number(input('Enter ID: '))
            const amount = Number(input('Enter amount: '))
            deposit(id,amount)
        }
        else if (customerChoice === 4){
            const id = Number(input('Enter ID: '))
            const amount = Number(input('Enter amount: '))
            withdraw(id,amount)
        }
        else if (customerChoice === 5){
            print(searchCustomer())
        }
        else if (customerChoice === 6){
            const id = readline.questionInt('Enter ID: ')
            closeAccount(id)
        }
        else if (customerChoice === 7){
            print(showStatistics())
        }
        else if (customerChoice === 0) break
    }   
}

main()