# Book Library API

A simple RESTful API for managing a collection of books.

## Description

This API allows you to perform CRUD (Create, Read, Update, Delete) operations on a list of books. The data is stored in memory, so it will be reset every time the server is restarted.

## Getting Started

These instructions will get you a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

You will need to have Node.js and npm installed on your machine.

* [Node.js](https://nodejs.org/)
* [npm](https://www.npmjs.com/)

### Installation

1. Clone the repo
   ```sh
   git clone https://github.com/Uttamdevsharma/book-api.git
   ```
2. Install NPM packages
   ```sh
   npm install
   ```
3. Create a `.env` file in the root directory and add the following line:
    ```
    PORT=3000
    ```

### Usage

To start the server, run the following command:

```sh
npm run start:dev
```

This will start the server using `nodemon`, which will automatically restart the server whenever you make changes to the code.

The server will be running at `http://localhost:3000`.

## API Endpoints

The following endpoints are available:

| Method | Endpoint      | Description                  |
|--------|---------------|------------------------------|
| GET    | `/books`      | Get all books                |
| POST   | `/books`      | Add a new book               |
| PUT    | `/books/:id`  | Update a book by its ID      |
| DELETE | `/books/:id`  | Delete a book by its ID      |

### `GET /books`

Returns a JSON array of all books.

**Example response:**

```json
[
    {
        "id": 1,
        "title": "The Great Gatsby",
        "author": "F. Scott Fitzgerald"
    },
    {
        "id": 2,
        "title": "To Kill a Mockingbird",
        "author": "Harper Lee"
    }
]
```

### `POST /books`

Adds a new book to the collection.

**Request body:**

```json
{
    "title": "The Alchemist",
    "author": "Paulo Coelho"
}
```

**Example response:**

```json
{
    "message": "successfully created"
}
```

### `PUT /books/:id`

Updates a book with the specified ID.

**Request body:**

```json
{
    "title": "The Alchemist",
    "author": "Paulo Coelho"
}
```

**Example response:**

```json
{
    "id": 10,
    "title": "The Alchemist",
    "author": "Paulo Coelho"
}
```

### `DELETE /books/:id`

Deletes a book with the specified ID.

**Example response:**

```json
{
    "message": "Books Deleted SuccessFully",
    "books": []
}
```

## Dependencies

* [cors](https://www.npmjs.com/package/cors): For enabling Cross-Origin Resource Sharing.
* [dotenv](https://www.npmjs.com/package/dotenv): For loading environment variables from a `.env` file.
* [express](https://www.npmjs.com/package/express): A minimal and flexible Node.js web application framework.
* [nodemon](https://www.npmjs.com/package/nodemon): For automatically restarting the server when file changes in the directory are detected.

## Running the tests

There are currently no tests for this project.

```sh
npm test
```

## Future Scope

* Add a database to persist the data.
* Add more features like searching and filtering books.
* Add user authentication and authorization.
* Add more comprehensive error handling.
* Write tests for the API endpoints.
