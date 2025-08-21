
import { createStore, combineReducers } from 'redux';

const initialBankState = { 
  accountBalance:10000
};

export const debitAction = (amt) => ({
  type: 'DEBIT',
  amount: amt
});

export const creditAction = (amt) => ({
  type: 'CREDIT',
  amount: amt
});

export const accountReducer = (
  state = initialBankState.accountBalance,
  action
) => {
  switch (action.type) {
    case 'DEBIT':
      return state - action.amount;
    case 'CREDIT':
      return state + action.amount;
    default:
      return state;
  }
};

export const bankReducers = combineReducers({
  accountBalance: accountReducer
});

export const bankStore = createStore(bankReducers);
