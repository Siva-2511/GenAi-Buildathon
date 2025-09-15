
const n8nWebhookURL = 'https://sivasubramaniyan.app.n8n.cloud/webhook/65e1856b-2969-442f-9ca0-d2e0033883ff';

async function getPlaceInfo(place) {
    const resultCard = document.getElementById('result-card');
    const loader = document.getElementById('loader');
    const placeContent = document.getElementById('placeContent');
    const placeImage = document.getElementById('placeImage');

    resultCard.classList.remove('hidden');
    loader.classList.remove('hidden');
    placeContent.classList.add('hidden');
    placeImage.classList.add('hidden');

    try {
        const response = await fetch(n8nWebhookURL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ placeName: place })
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const rawText = await response.text();
        console.log("Raw response from n8n:", rawText);

        if (!rawText) {
            throw new Error('Empty response body');
        }

        let data;
        try {
            data = JSON.parse(rawText);
        } catch (jsonError) {
            throw new Error('Invalid JSON format');
        }

        console.log("SUCCESS! Data received from n8n:", data);

        placeContent.textContent = data.content || 'No content available';
        placeImage.src = data.imageUrl || '';

        loader.classList.add('hidden');
        placeContent.classList.remove('hidden');
        placeImage.classList.remove('hidden');

    } catch (error) {
        console.error('Error fetching data:', error);

        placeContent.textContent = 'Sorry, something went wrong. Please check the console and try again.';
        loader.classList.add('hidden');
        placeContent.classList.remove('hidden');
        placeImage.classList.add('hidden');
    }
}
