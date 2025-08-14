<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Search</title>
    <link rel="stylesheet" href="style.css">
</head>

<body>
<?php
        $bookname = $_POST['bookname'];
        $file = fopen("db.txt", "r");
        $isValid = false;

        while(!(feof($file))){
            $line= fgets($file);
            $line = rtrim($line);
            $info = explode(":", $line);

            if (strtolower($bookname) == strtolower($info[0])){
                $isValid = true;
                echo "<h3>Book Information</h3>";
                echo "<table>";
                echo "<tr><th>Name</th><td>" . htmlspecialchars($info[0]) . "</td></tr>";
                echo "<tr><th>Author</th><td>" . htmlspecialchars($info[1]) . "</td></tr>";
                echo "<tr><th>Published Year</th><td>" . htmlspecialchars($info[2]) . "</td></tr>";
                echo "<tr><th>Summary</th><td>" . htmlspecialchars($info[3]) . "</td></tr>";
                echo "</table>";
                break;
            }
        }
        echo "<style>
                table {
                    width: 80%;
                    margin: 20px auto;
                    border-collapse: collapse;
                }
                th, td {
                    padding: 10px;
                    border: 1px solid #97ba625c;
                    text-align: left;
                }
                th {
                    background-color: #c3ddb4ab;
                    color: #333;
                }
                td {
                    background-color: #fafafad9;
                }
                .error {
                    color: red;
                    font-weight: bold;
                }
                

              </style>";

        fclose($file);
        if (!$isValid) {
            echo "<p class='error'>Book not found in the database.</p>";
        }

        // if (isset($_POST['Collection'])) {
        //     header("Location: collection.html");
        //     exit();
        // }
    ?>

    <!-- <form method="post">
        <input type="submit" name="Collection" value="Back to Collection" />
    </form> -->
    <footer>
        <a href="collection.html">Back To Collection</a>
    </footer>
</body>
</html>


