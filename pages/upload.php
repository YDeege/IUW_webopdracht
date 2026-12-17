<?php
if (isset($_FILES['foto']) && $_FILES['foto']['error'] === UPLOAD_ERR_OK) {
    $type = mime_content_type($_FILES['foto']['tmp_name']);
    if (in_array($type, ['image/jpeg', 'image/png', 'image/webp'])) {
        $naam = uniqid() . '.' . pathinfo($_FILES['foto']['name'], PATHINFO_EXTENSION);
        move_uploaded_file($_FILES['foto']['tmp_name'], 'uploads/' . $naam);
        echo 'Gelukt!';
    } else {
        echo 'Alleen afbeeldingen toegestaan.';
    }
}