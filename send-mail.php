<?php
/**
 * send-mail.php — IsaBosk Editorial
 * Requiere PHPMailer: composer require phpmailer/phpmailer
 * Subir la carpeta vendor/ junto a este archivo en Hostinger.
 */

header('Content-Type: application/json; charset=UTF-8');

// Solo permitir POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Método no permitido']);
    exit;
}

// Leer JSON del cuerpo
$input = json_decode(file_get_contents('php://input'), true);
if (!is_array($input)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Datos inválidos']);
    exit;
}

// ── Honeypot: los bots rellenan este campo, los humanos no ──
$honeypot = trim($input['website'] ?? '');
if ($honeypot !== '') {
    // Respuesta falsa positiva para no alertar al bot
    echo json_encode(['success' => true]);
    exit;
}

// Sanitizar entradas
$name    = trim(strip_tags($input['name']    ?? ''));
$email   = trim(strip_tags($input['email']   ?? ''));
$message = trim(strip_tags($input['message'] ?? ''));

if (!$name || !$email || !$message) {
    echo json_encode(['success' => false, 'error' => 'Todos los campos son obligatorios']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(['success' => false, 'error' => 'Correo electrónico inválido']);
    exit;
}

if (strlen($message) > 5000) {
    echo json_encode(['success' => false, 'error' => 'El mensaje es demasiado largo']);
    exit;
}

define('MAIL_FROM', 'editorial@isabosk.com');
define('MAIL_TO',   'editorial@isabosk.com');

// Cargar PHPMailer (archivos locales, sin Composer)
$pm = __DIR__ . '/phpmailer/';
if (!file_exists($pm . 'PHPMailer.php')) {
    error_log('PHPMailer no encontrado en /phpmailer/');
    echo json_encode(['success' => false, 'error' => 'Error de configuración del servidor']);
    exit;
}
require_once $pm . 'Exception.php';
require_once $pm . 'PHPMailer.php';
require_once $pm . 'SMTP.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

try {
    $mail = new PHPMailer(true);

    // Usa el sendmail del servidor (sin SMTP externo — funciona en Hostinger compartido)
    $mail->isMail();
    $mail->CharSet = 'UTF-8';

    // Remitente y destinatario
    $mail->setFrom(MAIL_FROM, 'IsaBosk Editorial — Web');
    $mail->addAddress(MAIL_TO, 'IsaBosk Editorial');
    $mail->addReplyTo($email, $name);

    // Contenido
    $mail->Subject = 'Consulta desde el sitio web — ' . $name;
    $mail->Body    = implode("\n", [
        'Nombre:  ' . $name,
        'Correo:  ' . $email,
        '',
        'Mensaje:',
        $message,
    ]);

    $mail->send();
    echo json_encode(['success' => true]);

} catch (Exception $e) {
    error_log('PHPMailer error: ' . $mail->ErrorInfo);
    echo json_encode(['success' => false, 'error' => 'No se pudo enviar el mensaje. Intentá más tarde.']);
}
