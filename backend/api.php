<?php
require_once 'config.php';

$method = $_SERVER['REQUEST_METHOD'];
$request = explode('/', trim($_SERVER['PATH_INFO'] ?? '', '/'));
$endpoint = $request[0] ?? '';

switch ($method) {
    case 'GET':
        handleGet($endpoint);
        break;
    case 'POST':
        handlePost($endpoint);
        break;
    default:
        http_response_code(405);
        echo json_encode(['error' => 'Method not allowed']);
}

function handleGet($endpoint) {
    global $pdo;
    
    switch ($endpoint) {
        case 'products':
            $stmt = $pdo->query("SELECT * FROM products ORDER BY created_at DESC");
            echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
            break;
            
        case 'cart':
            $username = $_GET['username'] ?? '';
            $stmt = $pdo->prepare("SELECT c.*, p.title, p.price, p.image FROM cart c JOIN products p ON c.product_id = p.id WHERE c.username = ?");
            $stmt->execute([$username]);
            echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
            break;
            
        case 'wishlist':
            $username = $_GET['username'] ?? '';
            $stmt = $pdo->prepare("SELECT w.*, p.title, p.price, p.image, p.category FROM wishlist w JOIN products p ON w.product_id = p.id WHERE w.username = ?");
            $stmt->execute([$username]);
            echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
            break;
            
        default:
            http_response_code(404);
            echo json_encode(['error' => 'Endpoint not found']);
    }
}

function handlePost($endpoint) {
    global $pdo;
    $data = json_decode(file_get_contents('php://input'), true);
    
    switch ($endpoint) {
        case 'register':
            $stmt = $pdo->prepare("INSERT INTO users (username, email, password) VALUES (?, ?, ?)");
            $result = $stmt->execute([$data['username'], $data['email'], password_hash($data['password'], PASSWORD_DEFAULT)]);
            echo json_encode(['success' => $result]);
            break;
            
        case 'login':
            $stmt = $pdo->prepare("SELECT * FROM users WHERE username = ? OR email = ?");
            $stmt->execute([$data['username'], $data['username']]);
            $user = $stmt->fetch(PDO::FETCH_ASSOC);
            
            if ($user && password_verify($data['password'], $user['password'])) {
                unset($user['password']);
                echo json_encode(['success' => true, 'user' => $user]);
            } else {
                echo json_encode(['success' => false, 'error' => 'Invalid credentials']);
            }
            break;
            
        case 'add-product':
            $stmt = $pdo->prepare("INSERT INTO products (title, description, category, price, seller, image) VALUES (?, ?, ?, ?, ?, ?)");
            $result = $stmt->execute([$data['title'], $data['description'], $data['category'], $data['price'], $data['seller'], $data['image']]);
            echo json_encode(['success' => $result, 'id' => $pdo->lastInsertId()]);
            break;
            
        case 'add-to-cart':
            $stmt = $pdo->prepare("INSERT INTO cart (username, product_id, quantity) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE quantity = quantity + ?");
            $result = $stmt->execute([$data['username'], $data['product_id'], $data['quantity'], $data['quantity']]);
            echo json_encode(['success' => $result]);
            break;
            
        case 'add-to-wishlist':
            $stmt = $pdo->prepare("INSERT IGNORE INTO wishlist (username, product_id) VALUES (?, ?)");
            $result = $stmt->execute([$data['username'], $data['product_id']]);
            echo json_encode(['success' => $result]);
            break;
            
        case 'place-order':
            $pdo->beginTransaction();
            try {
                // Create order
                $stmt = $pdo->prepare("INSERT INTO orders (order_number, username, total_amount) VALUES (?, ?, ?)");
                $stmt->execute([$data['order_number'], $data['username'], $data['total']]);
                $orderId = $pdo->lastInsertId();
                
                // Add order items
                foreach ($data['items'] as $item) {
                    $stmt = $pdo->prepare("INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)");
                    $stmt->execute([$orderId, $item['product_id'], $item['quantity'], $item['price']]);
                }
                
                // Clear cart
                $stmt = $pdo->prepare("DELETE FROM cart WHERE username = ?");
                $stmt->execute([$data['username']]);
                
                $pdo->commit();
                echo json_encode(['success' => true, 'order_id' => $orderId]);
            } catch (Exception $e) {
                $pdo->rollback();
                echo json_encode(['success' => false, 'error' => $e->getMessage()]);
            }
            break;
            
        default:
            http_response_code(404);
            echo json_encode(['error' => 'Endpoint not found']);
    }
}
?>