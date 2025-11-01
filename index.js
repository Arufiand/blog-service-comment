const express = require('express');
const bodyParser = require('body-parser');
const randomBytes = require('crypto').randomBytes;

const app = express();
const port = 4001;
app.use(bodyParser.json());

const commentsByPostId = {};

app.get('/posts/:id/comments', (req, res) => {
    res.send(commentsByPostId[req.params.id] || []);
});
app.post('/posts/:id/comments', (req, res) => {
    const commentId = randomBytes(4).toString('hex');
    const { content } = req.body;
    const postId = req.params.id;

    const comments = commentsByPostId[postId] || [];
    comments.push({ id: commentId, content });
    commentsByPostId[postId] = comments;

    res.status(201).send(comments);
});

app.listen(port, () => {
    console.log('Comments service is running on port 4001');
});