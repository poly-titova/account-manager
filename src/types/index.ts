export type AccountType = 'LDAP' | 'Локальная';

export interface LabelItem {
  text: string;
}

export interface Account {
  id: string;
  label: string;
  labelsArray: LabelItem[];
  type: AccountType;
  login: string;
  password: string | null;
  isValid: boolean;
  errors: {
    label?: boolean;
    login?: boolean;
    password?: boolean;
  };
}
