const express = require("express");
const axios = require("axios");
const app = express();

const path = require("path");
const PORT = 5000;

app.use(express.static(path.join(__dirname, "public")));

// Նշել Կայքերին, Վերցնել Ներսի Երկրին;
app.get('/api/horinac', async (req, res) => {
    const city = req.query.city || "Yerevan";
    
    try {
        const { data } = await axios.get(`https://wttr.in/${city}?format=j1`);
        res.json({data});
    }
    catch (error) {
        console.log(error + ' ' + 'Սխալ Հարցման ընթացքում;');
        return res.status(500).json({ error : 'Չհաջողվեց Ստանալ Տվյալններին;' });
    }
});

app.listen(PORT, () => {
    console.log("Server Running at http://localhost:5000");
});




