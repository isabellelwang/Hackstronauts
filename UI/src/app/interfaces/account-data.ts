import { Transaction, mockTransactions, mockTransactions2 } from "./transactions";

export interface AccountData {
    [key: string]: string | Transaction[] | null;
    firstName: string | null;
    lastName: string | null;
    ssn: string | null;
    dob: string | null;
    ucid: string | null;
    transactions: Transaction[] | null;
    email: string | null;
    phone: string | null;
    spouseUcid: string | null;
}

export const mockData: AccountData = {
    firstName: "John",
    lastName: "Doe",
    ssn: "534-32-2345",
    dob: "1990-01-01",
    ucid: "123456789",
    transactions: [mockTransactions],
    email: "johndoe@example.com",
    phone: "123-456-7890",
    spouseUcid: "B987654321",
  };

  export const mockData2: AccountData = {
    firstName: "John",
    lastName: "Doe",
    ssn: "534-32-2346",
    dob: "1990-01-01",
    ucid: "999999999",
    transactions: [mockTransactions2],
    email: "johndoe@example.com",
    phone: "123-456-7890",
    spouseUcid: "B987654321",
  };