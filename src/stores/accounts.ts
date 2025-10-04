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
      };
      this.accounts.push(newAccount);
    },

    updateAccount(updatedAccount: Account) {
      const index = this.accounts.findIndex(acc => acc.id === updatedAccount.id);
      if (index !== -1) {
        this.accounts[index] = {
          ...updatedAccount,
          labelsArray: parseLabels(updatedAccount.label),
        };
      }
    },

    removeAccount(id: string) {
      this.accounts = this.accounts.filter(account => account.id !== id);
    },

    revalidateAllAccounts() {
      this.accounts = this.accounts.map(account => {
        return {
          ...account,
          labelsArray: parseLabels(account.label)
        };
      });
    },
  },
  persist: {
    key: 'account-manager-data',
    storage: localStorage,
  },
});
