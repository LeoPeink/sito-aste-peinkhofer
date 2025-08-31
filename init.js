// init.js
db = db.getSiblingDB("mongo_aste");

// Creazione indice unico su username
db.users.createIndex(
  { username: 1 },
  { unique: true }
);

// Inserimento utenti di prova
db.users.insertMany([
  {
	_id: "68b499845f220f8915bf3701",
    username: "leopeink",
    password: "leo1",
    name: "leo",
    surname: "peink"
  },
  {
	_id: "68b49a845f220f8915bf3703",
    username: "andrea",
    password: "andrea",
    name: "andrea",
    surname: "andrea"
  },
  {
  _id: "68b49b075f220f8915bf3707",
  name: "carlo",
  surname: "carlo",
  username: "carlo",
  password: "carlo"
  }
]);

db.auctions.insertMany([

{
  title: "Smartphone di ultima generazione",
  description: "Bellissimo smartphone, vendo per inutilizzo, condizioni eccellenti",
  creatorId: "68b499845f220f8915bf3701",
  startingBid: 1200,
  currentBid: 1285,
  endDate: "2025-09-02T13:45",
  winnerId: "",
  bids: [
    {
      bidderId: "68b49a845f220f8915bf3703",
      amount: 1200,
      bidDate: "2025-08-31T18:56:58.381Z"
    },
    {
      bidderId: "68b49a845f220f8915bf3703",
      amount: 1225,
      bidDate: "2025-08-31T18:57:02.608Z"
    },
    {
      bidderId: "68b49b075f220f8915bf3707",
      amount: 1285,
      bidDate: "2025-08-31T18:57:31.261Z"
    },]
},
{
  title: "Computer portatile",
  description: "Nuovo computer portatile, 2 in 1",
  creatorId: "68b499845f220f8915bf3701",
  startingBid: 899,
  currentBid: 0,
  endDate: "2025-09-02T15:45",
  winnerId: "",
  bids: []
},
{
  title: "Scarpe da montagna",
  description: "Pedule in buone condizioni, usurate ma tengono",
  creatorId: "68b499845f220f8915bf3701",
  startingBid: 125,
  currentBid: 130,
  endDate: "2025-09-02T16:30",
  winnerId: "",
  bids: [
    {
      bidderId: "68b49b075f220f8915bf3707",
      amount: 130,
      bidDate: "2025-08-31T18:58:03.723Z"
    },
  ]
},
{
  title: "Mouse",
  description: "Mouse wireless per pc",
  creatorId: "68b49b075f220f8915bf3707",
  startingBid: 5,
  currentBid: 15,
  endDate: "2025-08-31T20:59",
  winnerId: "68b499845f220f8915bf3701",
  bids: [
    {
      bidderId: "68b499845f220f8915bf3701",
      amount: 15,
      bidDate: "2025-08-31T18:58:59.014Z"
    },
  ]
}
]);