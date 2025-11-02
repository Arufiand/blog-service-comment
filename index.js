const express = require('express');
const bodyParser = require('body-parser');
const randomBytes = require('crypto').randomBytes;
const cors = require('cors');
const axios = require('axios');

const app = express();
const port = 4001;
app.use(bodyParser.json());
app.use(cors());

const commentsByPostId = {};

app.get('/posts/:id/comments', (req, res) => {
    res.send(commentsByPostId[req.params.id] || []);
});
app.post('/posts/:id/comments', async (req, res) => {
    const commentId = randomBytes(4).toString('hex');
    const { content } = req.body;
    const postId = req.params.id;

    const comments = commentsByPostId[postId] || [];
    comments.push({ id: commentId, content });
    commentsByPostId[postId] = comments;

    void await axios.post('http://localhost:4005/events', {
        type: 'CommentCreated',
        data: {
            id: commentId,
            content,
            postId
        }
    });

    res.status(201).send(comments);
});

app.post('/events', (req, res) => {
    console.log('Received Event:', req.body.type);
    res.send({});
});

app.listen(port, () => {
    console.log('Comments service is running on port 4001');
});