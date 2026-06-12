const express = require('express');
const blog = require('./routes/blog')
const app = express();
const port = 3000;

app.use('/blog', blog)
app.use(express.static('public'))

app.get('/', (req, res) => {
  res.send('Hello World!');
});
app.post('/', (req, res) => {
  res.send('This is post request');
});
app.put('/', (req, res) => {
  res.send('This is put request');
});
app.delete('/', (req, res) => {
  res.send('This is delete request');
});

app.get('/mypage', (req, res) => {
  res.sendFile('/templates/MyPage.html', { root: __dirname });
})

app.get('/about', (req, res) => {
  res.send("About Us")
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
