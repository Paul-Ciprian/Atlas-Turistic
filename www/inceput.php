<?php
include 'conexiune.php';

// Luăm datele Spaniei pentru a le afișa pe prima pagină (featured)
$sqlFeatured = "SELECT * FROM tari WHERE nume = 'Spania'";
$resFeatured = $conn->query($sqlFeatured);
$tara = $resFeatured->fetch_assoc();
?>
<!DOCTYPE html>
<html lang="ro">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Atlas Geografic Interactiv</title>
    <link rel="stylesheet" href="style.css">
</head>

<body>
    <header class="header-inalt">
        <nav class="meniu-sus">
            <ul>
                <li><a href="inceput.php">Acasa</a></li>
                <li><a href="favorite.html">Favorite</a></li>
                <li><button id="toggleDarkMode" class="btn-tema">🌙</button></li>
            </ul>
        </nav>

        <div class="continut-erou">
            <h1>Atlas Geografic & Turistic</h1>
            <p>Descoperă Europa dintr-un singur click!</p>

            <form class="zona-cautare-mare" action="oras.php" method="GET">
                <input type="text" name="nume_oras" placeholder="Caută un oraș (ex: Paris, Roma, Berlin)..." required>
                <button type="submit">Exploreaza</button>
            </form>
        </div>
    </header>

    <main>
        <section id="profil-tara">
            <div class="detalii-container">
                <article class="card-info antet-tara-nou">
                    <img src="<?php echo $tara['cale_imagine_steag']; ?>" alt="Steag" class="steag-mic">
                    <h2><?php echo $tara['nume']; ?></h2>
                    <div class="info-scurta">
                        <p><strong>Capitala:</strong> <?php echo $tara['capitala']; ?></p>
                        <p><strong>Moneda:</strong> <?php echo $tara['moneda']; ?></p>
                        <p><strong>Limba:</strong> <?php echo $tara['limba']; ?></p>
                        <p><strong>Populatie:</strong> <?php echo $tara['populatie']; ?></p>
                    </div>
                </article>

                <article class="card-info istorie-box">
                    <h3>Scurt Istoric & Cultura</h3>
                    <p><?php echo $tara['scurt_istoric']; ?></p>
                    <button id="salveazaFavorit">Salveaza in Favorite</button>
                </article>
            </div>
        </section>
    </main>
    <script src="inceput.js"></script>
</body>

</html>