const input = document.getElementById('foto-input');
const preview = document.getElementById('preview');

// Eerder gekozen foto terugzetten na herladen
const opgeslagen = localStorage.getItem('mijnFoto');
if (opgeslagen) toonFoto(opgeslagen);

input.addEventListener('change', () => {
    const bestand = input.files[0];
    if (!bestand) return;

    const img = new Image();
    img.onload = () => {
        // Verkleinen, anders passen telefoonfoto's niet in localStorage
        const max = 800;
        const schaal = Math.min(1, max / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * schaal);
        canvas.height = Math.round(img.height * schaal);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);

        const data = canvas.toDataURL('image/jpeg', 0.8);
        toonFoto(data);
        try {
            localStorage.setItem('mijnFoto', data);
        } catch (e) {
            alert('De foto kon niet worden opgeslagen.');
        }
        URL.revokeObjectURL(img.src);
    };
    img.src = URL.createObjectURL(bestand);
});

function toonFoto(src) {
    preview.src = src;
    preview.style.display = 'block';
}