namespace HRB.OpenIt.Intellisave.Services
{
    public static class TaxSavingsService
    {
        public static string GetSavingsSummary()
        {
            //Since we dont have access to actual client data,
            //we are using hard coded values for demo purpose
            double income = 120000;
            double retirementContributions = 12000;
            double otherDeductions = 5000;
            string status = "single";

            double standardDeduction = status == "married" ? 29200 : 14600;

            // Original tax
            double adjustedIncome = income - retirementContributions;
            double taxableIncome = Math.Max(0, adjustedIncome - standardDeduction - otherDeductions);
            double originalTax = CalculateFederalTax(taxableIncome, status);

            // Hypothetical increased deductions
            double extraRetirement = 8000;
            double extraHSA = 2000;
            double newAdjustedIncome = income - (retirementContributions + extraRetirement);
            double newTaxableIncome = Math.Max(0, newAdjustedIncome - standardDeduction - otherDeductions - extraHSA);
            double newTax = CalculateFederalTax(newTaxableIncome, status);

            double taxSavings = originalTax - newTax;

            return
    $@"Your estimated tax before additional savings is **${originalTax:N0}**.If you increase your retirement contributions by ${extraRetirement} and contribute ${extraHSA} to an HSA,your estimated tax would drop to **${newTax:N0}**, saving you approximately **${taxSavings:N0}**.";
        }

        private static double CalculateFederalTax(double income, string status)
        {
            double tax = 0;

            if (status == "single")
            {
                if (income <= 11600)
                    tax = income * 0.10;
                else if (income <= 47150)
                    tax = 1160 + (income - 11600) * 0.12;
                else if (income <= 100525)
                    tax = 5426 + (income - 47150) * 0.22;
                else
                    tax = 17575.50 + (income - 100525) * 0.24;
            }
            else if (status == "married")
            {
                if (income <= 23200)
                    tax = income * 0.10;
                else if (income <= 94300)
                    tax = 2320 + (income - 23200) * 0.12;
                else if (income <= 201050)
                    tax = 10776 + (income - 94300) * 0.22;
                else
                    tax = 36576 + (income - 201050) * 0.24;
            }

            return tax;
        }
    }

}
