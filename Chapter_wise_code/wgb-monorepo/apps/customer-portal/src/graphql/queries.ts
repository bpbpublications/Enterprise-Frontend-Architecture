import { gql } from '@apollo/client';

export const OFFERS_QUERY = gql`
  query Offers($customerId: String!) {
    offers(customerId: $customerId) {
      id
      title
      description
      category
      expiresAt
    }
  }
`;

export const TRANSACTION_SUMMARY_QUERY = gql`
  query TransactionSummary($accountId: String!) {
    transactionSummary(accountId: $accountId) {
      accountId
      totalCreditsInMinorUnits
      totalDebitsInMinorUnits
      netChangeInMinorUnits
      recentTransactions {
        id
        merchantOrCounterparty
        amountInMinorUnits
        type
        status
        postedAt
      }
    }
  }
`;
