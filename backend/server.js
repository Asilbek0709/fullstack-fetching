import express from "express"
import cors from "cors"

const app = express();
app.use(cors());

let products = [
    {
        id: 1,
        title: "IPhone 14",
        price: 900,
        image: "https://picsum.photos/200?1",
    },
    {
        id: 2,
        title: "Macbook Pro",
        price: 900,
        image: "https://picsum.photos/200?2"
    },
    {
        id: 3,
        title: "AirPods",
        price: 900,
        image: "https://picsum.photos/200?3"
    }
];

setInterval(() => {
    products = products.map((p) => ({
        ...p,
        price: p.price + Math.floor(Math.random() * 50 - 25),
    }));
    console.log("Proces updated");
}, 3000);

app.get("/products", (req, res) => {
    res.json(products);
});

app.listen(4000, () => {
    console.log("Server: http://localhost:4000");
})