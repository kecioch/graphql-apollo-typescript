import React, { useEffect, useState } from "react";
import { useQuery, useSubscription } from "@apollo/client/react";
import { GET_BOOKS } from "../graphql/queries";
import { BOOK_CREATED } from "../graphql/subscriptions";

interface Book {
  author: String;
  title: String;
}

const BookList = () => {
  const [bookList, setBookList] = useState<Book[]>([]);

  const {
    data: booksData,
    loading: booksLoading,
    error: booksError,
  } = useQuery<{ books: Book[] }>(GET_BOOKS);

  useSubscription<{ bookCreated: Book }>(BOOK_CREATED, {
    onData: ({ data }) => {
      const payload = data?.data?.bookCreated;
      if (!payload) return;

      setBookList((prev) => [...prev, payload]);
      console.log("ON DATA", payload);
    },
  });

  useEffect(() => {
    if (booksData?.books) {
      setBookList(booksData.books);
    }
  }, [booksData]);

  if (booksLoading) return <p>Loading...</p>;
  if (booksError) return <p>Error: {booksError.message}</p>;

  return (
    <div>
      {bookList.map((book, index) => (
        <div key={index}>
          <h2>{book.title}</h2>
          <p>by {book.author}</p>
        </div>
      ))}
    </div>
  );
};

export default BookList;
