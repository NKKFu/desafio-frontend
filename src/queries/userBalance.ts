
// ### 1. User Balance

// You will need to create a component that displays the user's current balance. This component should be updated whenever the user makes a bet or wins a game.

// The component should handle the Brazilian Real currency format.

// ### 2. Making a Bet

// You will need to create a form that that allow a player to bet a certain amount of money, the bet should be subtracted from the user's balance and added to the total bet amount.

// The form should call the api endpoint `POST /bet`

// After making a bet, there should be a feedback to the user indicating whether the bet was successful or if there was an error (e.g. insufficient balance).

// The endpoint will return if the bet was won or lost, if the bet was won the amount won should be added to the user's balance and a feedback should be given to the user indicating that they won and how much they won.

// ### 3. Bet History

// You will need to create a page that displays the user's bet history. This page should show a list of all the bets the user has made, including the amount, the result (win/loss), and the date of the bet.

// The list should be paginated.

// The list should have filters of type (win/loss) and Id.

// The list should fetch from the api endpoint `GET /my-bets`

// ### 4. Canceling a Bet

// You will need to implement a feature that allows the user to cancel a bet that they have made. This should be done by calling the API endpoint `DELETE /my-bet/:id`.

// When a bet is canceled, the amount of the bet should be added back to the user's balance and the bet should be removed from the bet history.
