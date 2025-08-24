# Local Store E-commerce Platform Setup Instructions

## Backend Setup

1. Navigate to the server directory:
```
cd server
```

2. Install dependencies:
```
npm install
```

3. Create a `.env` file in the server directory with the following variables:
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/local-store-ecommerce
JWT_SECRET=your_secret_key
```

4. Start the backend server in development mode:
```
npm run dev
```

## Frontend Setup

1. Navigate to the client directory:
```
cd client
```

2. Install dependencies:
```
npm install
```

3. Start the frontend development server:
```
npm start
```

## Running the Full Application

1. Start MongoDB service if using locally

2. Open two terminal windows/tabs

3. In the first terminal:
```
cd server
npm run dev
```

4. In the second terminal:
```
cd client
npm start
```

5. Access the application at http://localhost:3000
