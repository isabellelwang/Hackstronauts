export interface Transaction {
    [key: string]: string | null;
    approvalStatus: string | null ;
    taxYear: string | null ;
    ciamid: string | null ;
    primaryTaxpayerUcid: string | null ;
    secondaryTaxpayerUcid: string | null ;
}

export const mockTransactions: Transaction = {
    approvalStatus: "approved",
    taxYear: "2021",
    ciamid: "C123456789",
    primaryTaxpayerUcid: "A123456789",
    secondaryTaxpayerUcid: "B987654321",
  };

  export const mockTransactions2: Transaction = {
    approvalStatus: "approved",
    taxYear: "2022",
    ciamid: "C123456789",
    primaryTaxpayerUcid: "A123456789",
    secondaryTaxpayerUcid: "B987654321",
  };