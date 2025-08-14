<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Online Book Store Register</title>
    <link rel="stylesheet" href="style.css">
</head>

<body>
    <?php
        $name = $_POST['name'];
        $password =$_POST['password'];
        
        $filea = fopen("users.txt","a") or die("can't open file");
        $line= $name.":".$password."\n";
        fwrite($filea, $line);
        fclose($filea);

        header("Location: index.html");
        exit();
    ?>
</body>
</html>


