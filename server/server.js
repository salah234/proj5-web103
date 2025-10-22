import express from 'express'
import path from 'path'
import favicon from 'serve-favicon'
import dotenv from 'dotenv'
import cors from 'cors';

// import the router from your routes file
import { createCarTable, priceAdjustChange} from './config/reset.js'
import carRoutes from './routes/carRoutes.js';
import carFeatureRoutes from './routes/carFeatureRoutes.js';
import carOptionsRoute from './routes/carOptionsRoutes.js';
import carFilteredRoutes from './routes/carFilteredRoutes.js';

dotenv.config()

const PORT = process.env.PORT || 3000

const app = express()
app.use(cors());
app.use(express.json())

const initDB = async () => {
    try {
        await createCarTable();
        await priceAdjustChange();
        console.log("DB Initialized");
    } catch (err) {
        console.error('Error init DB', err)
    }
}


if (process.env.NODE_ENV === 'development') {
    app.use(favicon(path.resolve('../', 'client', 'public', 'lightning.png')))
}
else if (process.env.NODE_ENV === 'production') {
    app.use(favicon(path.resolve('public', 'lightning.png')))
    app.use(express.static('public'))
}

// specify the api path for the server to use
app.get('/', (req, res) => {
    res.send('Hello, go to any route (/cars, /features, /options/, /car_filtered for more info)');
});
app.use('/api/cars', carRoutes);
app.use('/api/features', carFeatureRoutes);
app.use('/api/options', carOptionsRoute);
app.use('/api/car_filtered', carFilteredRoutes);

if (process.env.NODE_ENV === 'production') {
    app.get('/*', (_, res) =>
        res.sendFile(path.resolve('public', 'index.html'))
    )
}

initDB().then(() => {
    app.listen(PORT, () => {
        console.log(`server listening on http://localhost:${PORT}`)
    });
});