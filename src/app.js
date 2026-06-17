const express = require('express');
const logger = require('./middlewares/logger');
const futbolistasRouter = require('./routes/futbolistas');

const app = express();


app.use(express.json());
app.use(logger);





app.use('/futbolista', futbolistasRouter);

const PORT = 3008;

app.listen(PORT,() =>
    {
        console.log('hola futbolista bienvenido al club', PORT);
    }
);