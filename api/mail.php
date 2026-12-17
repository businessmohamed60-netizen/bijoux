<?php
// Notifications par e-mail des formulaires du site -> boîte de réception de la maison.
if (!defined('CONTACT_EMAIL')) define('CONTACT_EMAIL', 'contact@diamvero.com');

function notify_contact(string $subject, string $body, string $replyTo = ''): bool {
    try {
        $host = preg_replace('/^www\./', '', $_SERVER['HTTP_HOST'] ?? 'diamvero.com');
        $host = preg_match('/^[a-z0-9.-]+$/i', $host) ? $host : 'diamvero.com';
        $headers = [
            'From: DIAM\'VERO <no-reply@' . $host . '>',
            'MIME-Version: 1.0',
            'Content-Type: text/plain; charset=UTF-8',
            'Content-Transfer-Encoding: 8bit',
        ];
        $replyTo = str_replace(["\r", "\n"], '', $replyTo);
        if ($replyTo !== '' && filter_var($replyTo, FILTER_VALIDATE_EMAIL)) $headers[] = 'Reply-To: ' . $replyTo;
        $subject = str_replace(["\r", "\n"], ' ', $subject);
        return @mail(CONTACT_EMAIL, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, implode("\r\n", $headers));
    } catch (Throwable $e) {
        return false; // l'enregistrement en base ne doit jamais échouer à cause de l'e-mail
    }
}
