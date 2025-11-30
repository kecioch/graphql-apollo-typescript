import { gql } from "@apollo/client";

export const BOOK_CREATED = gql`
  subscription BookCreated {
    bookCreated {
      author
      title
    }
  }
`;
