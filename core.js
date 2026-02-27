'use strict';

const bank = {
  accounts: [],

  createAccount: function (ownerName) {
    const newAccount = {
      id: this.accounts.length + 1, owner: ownerName , balance: 0,
    };

    this.accounts.push(newAccount);
    return newAccount;
  },

  listAccounts: function() {
    for (let i = 0; i < this.accounts.length; i++) {
      console.log(this.accounts[i]);
    }
  },

  deposit: function (id, amount) {
    if (amount <= 0) {
      return 'Invalid Value'
    }

    for (let i = 0; i < this.accounts.length; i++) {
      if(this.accounts[i].id === id) {
        this.accounts[i].balance += amount;
        return this.balance;
      }
    };

    return 'Account not found'
  },

  withdraw: function(id, amount) {
    if(amount <= 0) {
      return 'Invalid Value'
    };

    for(let i = 0; i < this.accounts.length; i++) {
      if(this.accounts[i].id === id) {
        if(amount > this.balance) {
          return 'Insufficient funds'
        } else {
          this.accounts[i].balance -= amount;
          return this.balance;
        }
      }
    }

    return 'Account not found';
  },

  // return the full account object for a given id

  getAccount: function(id) {
    for(let i = 0; i < this.accounts.length; i++) {

      if(this.accounts[i].id === id) {
        return this.accounts[i];
      } 
    };

    return 'Try Again!';
  }
};
bank.createAccount("Rashad");
bank.createAccount('John');
bank.createAccount('Neymar');

bank.deposit(1, 700);
bank.deposit(2, 500);
bank.deposit(3, 10000);

bank.withdraw(1, 200);
bank.withdraw(2, 400);

console.log(bank.getAccount(1));
console.log(bank.getAccount(2));
console.log(bank.getAccount(3));

// console.log(bank);

// bank.listAccounts();
