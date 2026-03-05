# library-management-system

    This is a library mangement API BAckent The mangement of the user and the books

# Routers and the Endpoints

## /users
GET: Get all the list of users in the system
POST: Create/Register a new user 

## ./users/{id}
GET: Get a user by their ID
PUT: Updating a user by their ID
DELETE: Deleting a user bt their ID (Check if the user still has an issued book) && {is there any fine/pealty to br colleced}

## /user/subscription-deatils/{id}
GET: Get a user sunbsrcioitio details by their ID
    >> Date of subsrciption
    >> Valid till ?
    >> Fine if any ?

## /books
GET: Get the all books in the system
POST: Add a neew book to the system

## /books/{id}
GET: Get a Book by its ID
PUT: Update a book by its ID
DELETE: Dlecte a book by its ID

## /books/issued
GET: Get all the isssued books

## /books/issued/withFine
GET: GEt all issued books with their fine amount

## Subscription Types
    >>Basic (3 months)
    >> Standard (6 months)
    >>Premium (12 months)

>> If a uer missed the renewal date, teh user should be collected  with Rs.100
>> If a user misses his subscripiton, then user expected to pay RS.100
>> IF a user misses both renewal & subscription, the coloected amount should be Rs.200



## Commands:
npm init
npm i express
npm i nodemon --save-dev

npm run dev

To restore node_module and pakage-lock.json -->npm i/npm install