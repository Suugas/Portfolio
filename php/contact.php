<?php
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Méthode non autorisée.']);
    exit;
}

$name    = htmlspecialchars(trim($_POST['name'] ?? ''), ENT_QUOTES, 'UTF-8');
$email   = filter_var(trim($_POST['email'] ?? ''), FILTER_SANITIZE_EMAIL);
$subject = htmlspecialchars(trim($_POST['subject'] ?? 'Contact Portfolio'), ENT_QUOTES, 'UTF-8');
$message = htmlspecialchars(trim($_POST['message'] ?? ''), ENT_QUOTES, 'UTF-8');

if (empty($name) || empty($email) || empty($message)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Veuillez remplir tous les champs obligatoires.']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Adresse email invalide.']);
    exit;
}

// Adresse email de réception (à personnaliser)
$to = 'etudiant.dev@exemple.fr';
$mailSubject = "[Portfolio To Be Hero X] Nouveau message de $name ($subject)";
$mailBody = "Nom : $name\nEmail : $email\nSujet : $subject\n\nMessage :\n$message";
$headers = "From: noreply@portfolio.local\r\nReply-To: $email\r\nContent-Type: text/plain; charset=UTF-8";

// Envoi de l'email (fonctionne sur hébergement avec serveur SMTP / sendmail configuré)
@mail($to, $mailSubject, $mailBody, $headers);

echo json_encode([
    'success' => true,
    'message' => "Merci $name ! Votre message a bien été transmis."
]);
