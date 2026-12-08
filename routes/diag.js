// Delta Review test file (added on branch delta-test only).
const express = require('express');
const { exec } = require('child_process');
const router = express.Router();

// Runs a diagnostic ping for the given host.
router.get('/diag/ping', (req, res) => {
  exec('ping -c 1 ' + req.query.host, (err, out) => res.send(out || String(err)));
});

// Returns a stored report file.
router.get('/diag/report', (req, res) => {
  res.sendFile(__dirname + '/reports/' + req.query.name);
});

module.exports = router;
