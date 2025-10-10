Express API Gateway

A secure and scalable API Gateway built with Node.js + Express, using clustering and essential security middlewares.

Features

    Load balancing via Node cluster

     Security: helmet, xss-clean, express-mongo-sanitize, hpp

    Rate limiting with express-rate-limit

    Cross-origin access via cors

    Auto restart on worker crash

    Proxy routes for user, captain, and ride services

 Setup
npm install
node server.js


Make sure these services are running:

http://localhost:3001 → user

http://localhost:3002 → captain

http://localhost:3003 → ride

Gateway runs on http://localhost:3000

 Routes
Route	Target
/user	localhost:3001
/captain	localhost:3002
/ride	localhost:3003
🔒 Security Used

helmet → secure headers

xss-clean → prevent XSS

express-mongo-sanitize → stop NoSQL injection

hpp → prevent param pollution

express-rate-limit → limit requests

cors → allow cross-origin

🧩 Cluster & Logging

Uses all CPU cores for performance

Logs every request with timestamp + process ID

🧠 Tech Stack

Node.js · Express · express-http-proxy · Helmet · Rate Limit · XSS Clean · Mongo Sanitize · HPP · CORS
