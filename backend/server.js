import express from 'express';


const app = express();
app.get('/', (req, res) => {
    res.send('Hello World!');

});
app.get('/api/home', (req, res) => {
    const obj = [
        {
            "id": 1,
            "name": "Aurora Skyline",
            "image": "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
            "description": "A breathtaking view of the aurora dancing over a snowy mountain skyline."
        },
        {
            "id": 2,
            "name": "Serene Lake",
            "image": "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0",
            "description": "Crystal-clear waters reflecting the surrounding pine forest."
        },
        {
            "id": 3,
            "name": "Golden Desert",
            "image": "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
            "description": "Sweeping golden sand dunes under a bright blue sky."
        },
        {
            "id": 4,
            "name": "Misty Forest",
            "image": "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
            "description": "Early morning mist settling between towering evergreen trees."
        },
        {
            "id": 5,
            "name": "Ocean Sunset",
            "image": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
            "description": "Waves crashing as the sun dips below the horizon."
        },
        {
            "id": 6,
            "name": "Snowy Cabin",
            "image": "https://images.unsplash.com/photo-1482192596544-9eb780fc7f66",
            "description": "A cozy wooden cabin surrounded by a blanket of snow."
        },
        {
            "id": 7,
            "name": "Cherry Blossom Path",
            "image": "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0",
            "description": "A peaceful walkway covered with cherry blossom petals."
        },
        {
            "id": 8,
            "name": "Mountain Adventure",
            "image": "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
            "description": "Hikers trekking through rugged mountain trails."
        },
        {
            "id": 9,
            "name": "City Lights",
            "image": "https://images.unsplash.com/photo-1493246507139-91e8fad9978e",
            "description": "A glowing city skyline under the night sky."
        },
        {
            "id": 10,
            "name": "Tropical Paradise",
            "image": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
            "description": "Turquoise waters and palm trees swaying in the breeze."
        }
    ]
    // http://localhost:3000/api/home?serarch=name
    if (req.query.search) {
        const productFiltering = obj.filter((item) => { item.name.includes(req.query.serarch) })
        res.send(productFiltering);
        return;
    }


    setTimeout(() => {
        res.send(obj);
    }, 3000);

})


app.listen(3000, () => {
    console.log("Server is running on port 3000");
});
