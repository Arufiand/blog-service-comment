const express = require('express');
const bodyParser = require('body-parser');
const randomBytes = require('crypto').randomBytes;

const app = express();
const port = 4001;
app.use(bodyParser.json());

app.get('/posts/:id/comments', (req, res) => {});
app.post('/posts/:id/comments', (req, res) => {});

app.listen(port, () => {
    console.log('Comments service is running on port 4001');
});