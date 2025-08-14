<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Online Book Store Login</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <?php
        $name = $_POST['name'];
        $password =$_POST['password'];
        $file = fopen("users.txt", "r");
        $isValid = false;
        while(!(feof($file))){
            $line= fgets($file);
            $line = rtrim($line);
            $info = explode(":", $line);

            if (($name == $info[0] ) && ( $password == $info[1] )){
                $isValid = true;
                break;
            }
        }

        if ($isValid) {
            echo "<script>
                if (confirm('Welcome, $name!')) {
                    window.location.href = 'index.html';
                }
            </script>";
        } 
        else {
            echo "<script>
                if (confirm('Invalid username or password. Please try again.')) {
                    window.location.href = 'login.html';
                }
            </script>";
        }
    ?>
</body>
</html>