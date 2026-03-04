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
  },

  // transfer funds from one account to another
  transfer: function(fromid, toid, amount) {
    // validate amount

    if(amount <= 0) {
      return 'Invalid Value'
    };

    // find account id's

    let sender = null;
    let reciver = null;

    for(let i = 0; i < this.accounts.length; i++) {
      if(this.accounts[i].id === fromid) {
        sender = this.accounts[i]
      };

      if(this.accounts[i].id === toid) {
        reciver = this.accounts[i]
      };
    };

      if(!sender || !reciver){
        return 'Invalid id'
      };
      // transfer from sender to reciver

    if(amount > sender.balance) {
      return 'insufficient funds'
    };

    sender.balance -= amount;
    reciver.balance += amount;

    return 'Transfer succesful'
  }
};



bank.createAccount("Rashad");
bank.createAccount('John');
bank.createAccount('Neymar');
bank.createAccount('Emmanuel');

bank.deposit(1, 700);
bank.deposit(2, 500);
bank.deposit(3, 10000);
bank.deposit(4, 1000);

bank.withdraw(1, 200);
bank.withdraw(2, 400);

console.log(bank.getAccount(1));
console.log(bank.getAccount(2));
console.log(bank.getAccount(3));
console.log(bank.getAccount(4));

console.log(bank.transfer(4, 2, 600));
bank.transfer(1, 2, 100);
bank.transfer(3, 2, 4000);

// console.log(bank);

// bank.listAccounts();
