<?php
// config.php - Configuration file (optional, can be included)
$config = [
    'site_name' => "G' De Casa Homestay",
    'site_email' => "info@gdecasa.com",
    'admin_email' => "stay@gdecasa.com",
    'mail_subject' => "New Contact Form Submission - G' De Casa",
    'success_message' => "Thank you! Your message has been sent successfully.",
    'error_message' => "Sorry, there was an error sending your message. Please try again later."
];

// Enable error reporting for debugging (disable in production)
// error_reporting(E_ALL);
// ini_set('display_errors', 1);

// Set headers for JSON response
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit();
}

// Get and sanitize form data
function sanitize($data) {
    $data = trim($data);
    $data = stripslashes($data);
    $data = htmlspecialchars($data, ENT_QUOTES, 'UTF-8');
    return $data;
}

// Validate email
function isValidEmail($email) {
    return filter_var($email, FILTER_VALIDATE_EMAIL);
}

// Validate phone (Indian phone numbers + international)
function isValidPhone($phone) {
    // Remove all non-digit characters except + at the beginning
    $cleaned = preg_replace('/[^\d+]/', '', $phone);
    return strlen($cleaned) >= 10 && strlen($cleaned) <= 15;
}

// Validate name
function isValidName($name) {
    return preg_match('/^[a-zA-Z\s.\'-]{2,50}$/', $name);
}

// Get raw POST data
$rawData = file_get_contents('php://input');
$data = json_decode($rawData, true);

// If JSON decoding failed, try form-data
if (json_last_error() !== JSON_ERROR_NONE) {
    $data = $_POST;
}

// Check if all required fields are present
$required_fields = ['first', 'last', 'email', 'phone', 'message'];
foreach ($required_fields as $field) {
    if (empty($data[$field])) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => "Missing required field: $field"
        ]);
        exit();
    }
}

// Sanitize all inputs
$first_name = sanitize($data['first']);
$last_name = sanitize($data['last']);
$email = sanitize($data['email']);
$phone = sanitize($data['phone']);
$message = sanitize($data['message']);

// Validate inputs
// $errors = [];

// if (!isValidName($first_name)) {
//     $errors[] = "First name must contain only letters and be 2-50 characters";
// }

// if (!isValidName($last_name)) {
//     $errors[] = "Last name must contain only letters and be 2-50 characters";
// }

// if (!isValidEmail($email)) {
//     $errors[] = "Please provide a valid email address";
// }

// if (!isValidPhone($phone)) {
//     $errors[] = "Please provide a valid phone number (10-15 digits)";
// }

// if (strlen($message) < 10) {
//     $errors[] = "Message must be at least 10 characters";
// }

// if (strlen($message) > 2000) {
//     $errors[] = "Message is too long (maximum 2000 characters)";
// }

// // If there are validation errors
// if (!empty($errors)) {
//     http_response_code(400);
//     echo json_encode([
//         'success' => false,
//         'message' => 'Validation failed',
//         'errors' => $errors
//     ]);
//     exit();
// }

// Prepare email content
$to = $config['admin_email'];
// $cc = $config['secondary_email']; // Send copy to secondary email

$subject = $config['mail_subject'] . " - " . date('Y-m-d H:i:s');

$email_content = "
<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #D4AF37; color: white; padding: 20px; text-align: center; }
        .content { background-color: #f9f9f9; padding: 30px; border: 1px solid #ddd; }
        .field { margin-bottom: 15px; }
        .label { font-weight: bold; color: #555; }
        .value { color: #333; }
        .footer { margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; color: #777; font-size: 12px; }
    </style>
</head>
<body>
    <div class='container'>
        <div class='header'>
            <h2>New Contact Form Submission</h2>
            <p>{$config['site_name']}</p>
        </div>
        
        <div class='content'>
            <div class='field'>
                <span class='label'>Date & Time:</span><br>
                <span class='value'>" . date('F j, Y, g:i a') . "</span>
            </div>
            
            <div class='field'>
                <span class='label'>Name:</span><br>
                <span class='value'>$first_name $last_name</span>
            </div>
            
            <div class='field'>
                <span class='label'>Email:</span><br>
                <span class='value'><a href='mailto:$email'>$email</a></span>
            </div>
            
            <div class='field'>
                <span class='label'>Phone:</span><br>
                <span class='value'>$phone</span>
            </div>
            
            <div class='field'>
                <span class='label'>Message:</span><br>
                <span class='value'>" . nl2br($message) . "</span>
            </div>
            
            <div class='field'>
                <span class='label'>IP Address:</span><br>
                <span class='value'>" . $_SERVER['REMOTE_ADDR'] . "</span>
            </div>
            
            <div class='field'>
                <span class='label'>User Agent:</span><br>
                <span class='value'>" . ($_SERVER['HTTP_USER_AGENT'] ?? 'Unknown') . "</span>
            </div>
        </div>
        
        <div class='footer'>
            <p>This email was sent from the contact form on {$config['site_name']} website.</p>
            <p>Please do not reply to this automated message.</p>
        </div>
    </div>
</body>
</html>
";

// Email headers
$headers = [
    'From' => $config['site_name'] . ' <' . $config['site_email'] . '>',
    'Reply-To' => $first_name . ' ' . $last_name . ' <' . $email . '>',
    'Cc' => $cc,
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/html; charset=UTF-8',
    'X-Mailer' => 'PHP/' . phpversion()
];

// Function to send email with multiple fallback methods
function sendEmail($to, $subject, $message, $headers) {
    // Method 1: PHP's mail() function
    try {
        // Convert headers array to string
        $headers_string = '';
        foreach ($headers as $key => $value) {
            $headers_string .= "$key: $value\r\n";
        }
        
        if (mail($to, $subject, $message, $headers_string)) {
            return true;
        }
    } catch (Exception $e) {
        // Log error if needed
        error_log("Mail function failed: " . $e->getMessage());
    }
    
    return false;
}

// Attempt to send email
$email_sent = sendEmail($to, $subject, $email_content, $headers);

// If email sent successfully, also send confirmation to user
if ($email_sent) {
    // Send confirmation email to user
    $user_subject = "Thank you for contacting " . $config['site_name'];
    $user_message = "
    <html>
    <body>
        <h2>Thank You for Contacting Us!</h2>
        <p>Dear $first_name,</p>
        <p>Thank you for getting in touch with <strong>{$config['site_name']}</strong>. We have received your message and will get back to you within 24-48 hours.</p>
        
        <p><strong>Your Message Summary:</strong></p>
        <ul>
            <li><strong>Name:</strong> $first_name $last_name</li>
            <li><strong>Email:</strong> $email</li>
            <li><strong>Phone:</strong> $phone</li>
            <li><strong>Message:</strong> " . substr($message, 0, 200) . (strlen($message) > 200 ? '...' : '') . "</li>
        </ul>
        
        <p><strong>Our Contact Information:</strong></p>
        <ul>
            <li><strong>Phone:</strong> +91 94463 68826 / +91 97453 96626</li>
            <li><strong>Email:</strong> stay@gdecasa.com</li>
            <li><strong>Address:</strong> 22-2/3, Opposite to Bhagavati temple, Kilithattumukku, Varkala - 695141</li>
        </ul>
        
        <p>Best regards,<br>
        The Team at {$config['site_name']}</p>
        
        <hr>
        <p style='font-size: 12px; color: #777;'>
            This is an automated message. Please do not reply to this email.
        </p>
    </body>
    </html>
    ";
    
    $user_headers = [
        'From' => $config['site_name'] . ' <' . $config['site_email'] . '>',
        'MIME-Version' => '1.0',
        'Content-Type' => 'text/html; charset=UTF-8'
    ];
    
    // Send confirmation to user (non-blocking)
    sendEmail($email, $user_subject, $user_message, $user_headers);
    
    // Save to database or file (optional)
    $log_entry = [
        'timestamp' => date('Y-m-d H:i:s'),
        'first_name' => $first_name,
        'last_name' => $last_name,
        'email' => $email,
        'phone' => $phone,
        'message' => $message,
        'ip_address' => $_SERVER['REMOTE_ADDR'],
        'status' => 'sent'
    ];
    
    // Log to file (optional)
    $log_file = 'contact_submissions.log';
    file_put_contents($log_file, json_encode($log_entry) . PHP_EOL, FILE_APPEND);
    
    // Return success response
    echo json_encode([
        'success' => true,
        'message' => $config['success_message']
    ]);
} else {
    // Log the failed attempt
    error_log("Failed to send email for contact form submission from: $email");
    
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => $config['error_message']
    ]);
}

exit();