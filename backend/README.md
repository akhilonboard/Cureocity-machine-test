
## Steps to start project

#### add .env in project root with following values
```http
NODE_ENV=development
PORT=4001
MONGO_URI=mongodb://localhost:27017/shopping-list
JWT_SECRET=0b87cd9eb97d9843aeee7cc635a1ea9f43b7ffaff4d3ecbcf09d547b5f9f140a646527a4fce92ab83fb9fc70443ca4f3a0310e8daacde5b2da7d4fe6dedd91eb
JWT_EXPIRES_IN='24h'
COOKIE_SECRET='b8e95c114e268a2366b0ca28ff625f1b0b261c79279bae2cfa5698c7e78b7973945c5f537ca74f7a98f222a02a6ec404fe12e75dbd23dccdda712c6a72eb9aa5'
```

#### Run npm run seed to seed db
#### Run "npm run start:dev" or "npm run start" to start server

