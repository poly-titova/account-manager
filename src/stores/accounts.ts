import { defineStore } from 'pinia';
import type { Account, LabelItem } from '../types';
import { v4 as uuidv4 } from 'uuid';

interface AccountsState {
  accounts: Account[];
}

function parseLabels(labelString: string): LabelItem[] {
  if (!labelString) return [];
  return labelString
    .split(';')
    .map(tag => tag.trim())
    .filter(Boolean)
    .map(text => ({ text }));
}

function validateAccount(account: Partial<Account>): { isValid: boolean; errors: Account['errors'] } {
  const errors: Account['errors'] = {};
  let isValid = true;

  if (!account.login || account.login.length === 0 || account.login.length > 100) {
    errors.login = true;
    isValid = false;
  }

  if (account.type === 'Локальная') {
    if (!account.password || account.password.length === 0 || account.password.length > 100) {
      errors.password = true;
      isValid = false;
    }
  }

  if (account.label && account.label.length > 50) {
    errors.label = true;
    isValid = false;
  }

  return { isValid, errors };
}


export const useAccountsStore = defineStore('accounts', {
  state: (): AccountsState => ({
    accounts: [],
  }),
  actions: {
    addAccount() {
      const newAccount: Account = {
        id: uuidv4(),
        label: '',
        labelsArray: [],
        type: 'Локальная',
        login: '',
        password: '',
        isValid: false,
        errors: {
          login: true,
          password: true,
          label: false,
        },
      };
      this.accounts.push(newAccount);
    },

    updateAccount(updatedAccount: Account) {
      const index = this.accounts.findIndex(acc => acc.id === updatedAccount.id);
      if (index !== -1) {
        const { isValid, errors } = validateAccount(updatedAccount);

        this.accounts[index] = {
          ...updatedAccount,
          labelsArray: parseLabels(updatedAccount.label),
          isValid,
          errors,
        };
      }
    },

    removeAccount(id: string) {
      this.accounts = this.accounts.filter(account => account.id !== id);
    },

    revalidateAllAccounts() {
      this.accounts = this.accounts.map(account => {
        const { isValid, errors } = validateAccount(account);
        return {
          ...account,
          labelsArray: parseLabels(account.label),
          isValid,
          errors,
        };
      });
    },
  },
  persist: {
    key: 'account-manager-data',
    storage: localStorage,
  },
});
