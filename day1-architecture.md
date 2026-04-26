
1. Server sends request to Daraja API.
2. Daraja triggers STK Push to user's phone
3. User enters their PIN.
4. Safaricom sends the transaction result to your ngrok URL (the callback).
5. Server acknowledges receipt and updates the "database" (or console).


# Assignment
explain:
- Why Daraja calls your server and not the other way around
- Why you need ngrok (or a real server) for the callback
- What would happen if you lost the callback (hint: the customer would be charged but you would not know)

## Daraja Intergration
Getting the Daraja integration right is the difference between a professional platform and a customer service nightmare. Here is the breakdown:

- Why Daraja calls your server and not the other way around
1. *Why Daraja calls you*: Daraja pushes data once the user pays.

- Why you need ngrok (or a real server) for the callback
2. *Why you need ngrok*: Safaricom needs a public bridge to localhost.
- * Ngrok* Creates a secure tunnel from the public internet to your local machine.
Safaricom cannot "see" a server running on localhost:5000. It lives only on your computer. To receive a callback, your server must be on the public internet.

- What would happen if you lost the callback
3. *The lost callback*: Payment finishes but your server never knows.
- In a standard request, you ask a server for data. In a Webhook (Callback), the roles are reversed.
- When you lose a callback, you enter a state of asynchronous failure

- When a user enters their PIN on their phone, Safaricom’s servers process it. Once finished, Safaricom needs to tell your server if the payment succeeded or failed.

### The "Ghost Transaction" (Lost Callbacks)
+ When you lose a callback, you enter a state of asynchronous failure. This is the most common point of failure for Kenyan developers integrating M-Pesa.
### The Concept
+ Think of it as a "Silent Success." In a standard API call, you ask for data and wait for it. 
+ With Daraja, you send an STK Push and then "hang up." Safaricom handles the rest on the user’s phone. 
+ If the communication back to your server is broken, the money moves on Safaricom's side, but your database remains unchanged.

### Why and How it Happens
*Tunnel Timeouts*: If you are using the free version of ngrok, your URL can expire or the tunnel might snap. If Safaricom tries to "ping" an expired URL, the data is lost in the void.

*Server Downtime*: If Express server crashes due to an unhandled promise or a syntax error right when the callback hits, it returns a 500 error. that transaction record is never created.

*Logic Errors*: If your callback route doesn't immediately send a ResultCode: 0 back to Safaricom, or if your database logic fails, the transaction completes on the phone, but website will still show the order as "Pending."

*The Result*: Customer gets a confirmation SMS but no service, leading to manual reconciliations, which defeats the purpose of the API.
h