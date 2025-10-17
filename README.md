# Assignment A: UPI Payment Flow (Backend)

This is the backend service for the UPI Payment Flow assignment. It's a Node.js and Express application built with an MVC architecture.

Its primary responsibilities are:
-   Generating a unique order ID for each payment request.
-   Creating a UPI deep-link for the frontend.
-   Providing an endpoint to check the payment status.
-   Providing a webhook endpoint to receive (simulated) payment confirmations.

## Tech Stack ⚙️
-   **Node.js**: JavaScript runtime environment.
-   **Express**: Web server framework for Node.js.
-   **CORS**: Middleware to enable cross-origin requests from the frontend.
-   **UUID**: To generate unique order IDs.

## API Endpoints 📡

| Method | Endpoint                    | Description                                       |
| :----- | :-------------------------- | :------------------------------------------------ |
| `POST` | `/api/create-order`         | Creates a new order and returns an `orderId` and `upiUrl`. |
| `GET`  | `/api/order-status/:orderId`| Checks the current status (`PENDING` or `SUCCESS`) of an order. |
| `POST` | `/api/payment-webhook`      | (For simulation) Updates an order's status to `SUCCESS`. |

## How to Run Locally 🚀

1.  Navigate to the `assignment-a/backend` directory.
2.  Install the required dependencies:
    ```bash
    npm install
    ```
3.  **Important:** Open `controllers/paymentController.js` and replace the placeholder `payeeAddress` and `payeeName` with your actual UPI details.
4.  Start the server:
    ```bash
    node index.js
    ```
5.  The server will be running on `http://localhost:3001`.
