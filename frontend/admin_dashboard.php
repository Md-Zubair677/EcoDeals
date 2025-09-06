<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>EcoFinds Admin Dashboard</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.1.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body>
    <div class="container mt-4">
        <h1 class="text-center mb-4">🌱 EcoFinds Admin Dashboard</h1>
        
        <?php
        $servername = "localhost";
        $username = "root";
        $password = "";
        $dbname = "ecofinds";

        try {
            $conn = new mysqli($servername, $username, $password, $dbname);
            
            if ($conn->connect_error) {
                throw new Exception("Connection failed: " . $conn->connect_error);
            }

            // Get total counts
            $userCount = $conn->query("SELECT COUNT(*) as count FROM users")->fetch_assoc()['count'];
            $productCount = $conn->query("SELECT COUNT(*) as count FROM products")->fetch_assoc()['count'];
            $cartCount = $conn->query("SELECT COUNT(*) as count FROM cart")->fetch_assoc()['count'];
            $orderCount = $conn->query("SELECT COUNT(*) as count FROM orders")->fetch_assoc()['count'];
        ?>

        <!-- Summary Cards -->
        <div class="row mb-4">
            <div class="col-md-3">
                <div class="card bg-primary text-white">
                    <div class="card-body">
                        <h5>Total Users</h5>
                        <h2><?php echo $userCount; ?></h2>
                    </div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="card bg-success text-white">
                    <div class="card-body">
                        <h5>Total Products</h5>
                        <h2><?php echo $productCount; ?></h2>
                    </div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="card bg-warning text-white">
                    <div class="card-body">
                        <h5>Cart Items</h5>
                        <h2><?php echo $cartCount; ?></h2>
                    </div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="card bg-info text-white">
                    <div class="card-body">
                        <h5>Total Orders</h5>
                        <h2><?php echo $orderCount; ?></h2>
                    </div>
                </div>
            </div>
        </div>

        <!-- Users Table -->
        <div class="card mb-4">
            <div class="card-header">
                <h3>📊 All Enrolled Users</h3>
            </div>
            <div class="card-body">
                <div class="table-responsive">
                    <table class="table table-striped">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Username</th>
                                <th>Email</th>
                                <th>Products Listed</th>
                                <th>Cart Items</th>
                                <th>Orders Made</th>
                                <th>Registration Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            <?php
                            $sql = "SELECT u.*, 
                                    COUNT(DISTINCT p.id) as product_count,
                                    COUNT(DISTINCT c.id) as cart_count,
                                    COUNT(DISTINCT o.id) as order_count
                                    FROM users u 
                                    LEFT JOIN products p ON u.username = p.seller_username
                                    LEFT JOIN cart c ON u.id = c.user_id
                                    LEFT JOIN orders o ON u.id = o.user_id
                                    GROUP BY u.id
                                    ORDER BY u.created_at DESC";
                            
                            $result = $conn->query($sql);
                            
                            if ($result->num_rows > 0) {
                                while($row = $result->fetch_assoc()) {
                                    echo "<tr>";
                                    echo "<td>" . $row['id'] . "</td>";
                                    echo "<td><strong>" . htmlspecialchars($row['username']) . "</strong></td>";
                                    echo "<td>" . htmlspecialchars($row['email']) . "</td>";
                                    echo "<td><span class='badge bg-success'>" . $row['product_count'] . "</span></td>";
                                    echo "<td><span class='badge bg-warning'>" . $row['cart_count'] . "</span></td>";
                                    echo "<td><span class='badge bg-info'>" . $row['order_count'] . "</span></td>";
                                    echo "<td>" . date('M j, Y', strtotime($row['created_at'])) . "</td>";
                                    echo "</tr>";
                                }
                            } else {
                                echo "<tr><td colspan='7' class='text-center'>No users found</td></tr>";
                            }
                            ?>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <!-- Recent Products -->
        <div class="card mb-4">
            <div class="card-header">
                <h3>📦 Recent Products</h3>
            </div>
            <div class="card-body">
                <div class="table-responsive">
                    <table class="table table-striped">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Title</th>
                                <th>Price</th>
                                <th>Category</th>
                                <th>Seller</th>
                                <th>Date Added</th>
                            </tr>
                        </thead>
                        <tbody>
                            <?php
                            $sql = "SELECT * FROM products ORDER BY created_at DESC LIMIT 10";
                            $result = $conn->query($sql);
                            
                            if ($result->num_rows > 0) {
                                while($row = $result->fetch_assoc()) {
                                    echo "<tr>";
                                    echo "<td>" . $row['id'] . "</td>";
                                    echo "<td>" . htmlspecialchars($row['title']) . "</td>";
                                    echo "<td>$" . number_format($row['price'], 2) . "</td>";
                                    echo "<td><span class='badge bg-secondary'>" . $row['category'] . "</span></td>";
                                    echo "<td>" . htmlspecialchars($row['seller_username']) . "</td>";
                                    echo "<td>" . date('M j, Y', strtotime($row['created_at'])) . "</td>";
                                    echo "</tr>";
                                }
                            } else {
                                echo "<tr><td colspan='6' class='text-center'>No products found</td></tr>";
                            }
                            ?>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <!-- Cart Items -->
        <div class="card mb-4">
            <div class="card-header">
                <h3>🛒 Current Cart Items</h3>
            </div>
            <div class="card-body">
                <div class="table-responsive">
                    <table class="table table-striped">
                        <thead>
                            <tr>
                                <th>User</th>
                                <th>Product</th>
                                <th>Quantity</th>
                                <th>Added Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            <?php
                            $sql = "SELECT c.*, u.username, p.title 
                                    FROM cart c 
                                    JOIN users u ON c.user_id = u.id 
                                    JOIN products p ON c.product_id = p.id 
                                    ORDER BY c.added_at DESC";
                            $result = $conn->query($sql);
                            
                            if ($result->num_rows > 0) {
                                while($row = $result->fetch_assoc()) {
                                    echo "<tr>";
                                    echo "<td>" . htmlspecialchars($row['username']) . "</td>";
                                    echo "<td>" . htmlspecialchars($row['title']) . "</td>";
                                    echo "<td>" . $row['quantity'] . "</td>";
                                    echo "<td>" . date('M j, Y', strtotime($row['added_at'])) . "</td>";
                                    echo "</tr>";
                                }
                            } else {
                                echo "<tr><td colspan='4' class='text-center'>No cart items found</td></tr>";
                            }
                            ?>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <?php
            $conn->close();
        } catch(Exception $e) {
            echo "<div class='alert alert-danger'>Error: " . $e->getMessage() . "</div>";
        }
        ?>

        <div class="text-center mt-4">
            <a href="index.html" class="btn btn-primary">← Back to Website</a>
            <button onclick="location.reload()" class="btn btn-success">🔄 Refresh Data</button>
        </div>
    </div>
</body>
</html>