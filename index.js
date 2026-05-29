const express = require('express');

const app = express();

const port = process.env.PORT || 3000;

app.get('/api/:date?', (req, res) => {
    const { date } = req.params;

    let parsedDate;

    if (!date) {
        parsedDate = new Date();
    } else {
        parsedDate = /^\d+$/.test(date)
            ? new Date(Number(date))
            : new Date(date);
    }

    if (parsedDate.toString() === 'Invalid Date') {
        return res.json({
            error: 'Invalid Date'
        });
    }

    res.json({
        unix: parsedDate.getTime(),
        utc: parsedDate.toUTCString()
    });
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});