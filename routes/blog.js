const express = require('express');
const router = express.Router();
const fs = require('fs')

//middleware1
router.use((req, res, next) => {
  req.log = `${req.method} at timestamp ${Date.now()} and ${req.originalUrl}`;
  console.log('m1');
  next()
})

//middleware2
router.use((req, res, next) => {
  fs.appendFileSync('logs.txt', `\n${req.log}`)
  console.log('m2');
  next()
})

router.get('/', (req, res) => {
  res.send("Blog")
})

router.get('/:slug', (req, res) => {
  res.send(`Blog about ${req.params.slug}`)
})

module.exports = router