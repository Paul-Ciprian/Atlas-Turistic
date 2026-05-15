<?php
include 'conexiune.php';
$numeOrasCautat = isset($_GET['nume_oras']) ? trim($_GET['nume_oras']) : 'Roma';
$hotelSelectatId = isset($_GET['hotel_id']) ? intval($_GET['hotel_id']) : null;

// --- GATE AJAX: Trimite DOAR detaliile hotelului când se dă click ---
if (isset($_GET['ajax_hotel'])) {
    if ($hotelSelectatId) {
        $infoH = $conn->query("SELECT * FROM hoteluri WHERE id = $hotelSelectatId")->fetch_assoc();
        $prox = $conn->query("SELECT p.distanta_metri, obj.nume, obj.categorie FROM proximitate_obiective p JOIN obiective_turistice obj ON p.obiectiv_id = obj.id WHERE p.hotel_id = $hotelSelectatId ORDER BY p.distanta_metri ASC");
        $categorii = [];
        while ($r = $prox->fetch_assoc()) {
            $categorii[$r['categorie']][] = $r;
        }
        $com = $conn->query("SELECT * FROM comentarii_hoteluri WHERE hotel_id = $hotelSelectatId ORDER BY data_adaugare DESC");
?>
        <div class="glass-panel-booking animate-fade-in">
            <div style="border-bottom: 1px solid #eee; padding-bottom: 15px; margin-bottom: 20px; display:flex; justify-content:space-between; align-items:center;">
                <h2 style="font-size: 1.4rem; margin: 0; color: #1e293b;"><i class="fa-solid fa-hotel" style="color: #3b82f6; margin-right: 10px;"></i><?php echo $infoH['nume']; ?></h2>
                <button onclick="inchideDetalii()" style="background:none; border:none; cursor:pointer; font-size:1.5rem;">&times;</button>
            </div>
            <div class="layout-detalii-hotel">
                <div class="zona-obiective">
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 25px;">
                        <?php foreach ($categorii as $cat => $lista): ?>
                            <div class="categorie-box">
                                <h3><i class="fa-solid fa-location-dot"></i> <?php echo $cat; ?></h3>
                                <?php foreach ($lista as $o): ?>
                                    <div class="item-obiectiv">
                                        <span><?php echo $o['nume']; ?></span>
                                        <span style="color: #2563eb; font-weight: 600;"><?php echo ($o['distanta_metri'] >= 1000) ? (number_format($o['distanta_metri'] / 1000, 1) . ' km') : ($o['distanta_metri'] . ' m'); ?></span>
                                    </div>
                                <?php endforeach; ?>
                            </div>
                        <?php endforeach; ?>
                    </div>
                </div>
                <div class="zona-recenzii">
                    <h3 style="margin-top:0; color:#1e293b;">Recenzii Oaspeți</h3>
                    <div style="max-height: 250px; overflow-y: auto; margin-top:10px;">
                        <?php while ($c = $com->fetch_assoc()): ?>
                            <div class="recenzie-card"><b><?php echo htmlspecialchars($c['nume_utilizator']); ?>:</b> <?php echo htmlspecialchars($c['mesaj']); ?></div>
                        <?php endwhile; ?>
                    </div>
                </div>
            </div>
        </div>
<?php
    }
    exit;
}

// --- DATE PAGINA INTEGRALA ---
$sql = "SELECT orase.*, tari.nume AS tara_nume, tari.cale_imagine_steag, tari.capitala FROM orase JOIN tari ON orase.tara_id = tari.id WHERE orase.nume LIKE CONCAT('%', ?, '%') LIMIT 1";
$stmt = $conn->prepare($sql);
$stmt->bind_param("s", $numeOrasCautat);
$stmt->execute();
$oras = $stmt->get_result()->fetch_assoc();
$idOras = $oras['id'];
$hoteluri = $conn->query("SELECT * FROM hoteluri WHERE oras_id = $idOras");
?>
<!DOCTYPE html>
<html lang="ro">

<head>
    <meta charset="utf-8" />
    <title><?php echo $oras['nume']; ?> - Atlas</title>
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" rel="stylesheet" />
    <link rel="stylesheet" href="oras2.css">
    <style>
        .bg-hero {
            background: linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('<?php echo $oras['imagine_fundal']; ?>');
            background-size: cover;
            background-attachment: fixed;
            transition: 0.5s;
        }

        .prognoza-7-zile {
            display: flex !important;
            flex-direction: row !important;
            justify-content: space-between;
            text-align: center;
            margin-top: 15px;
            width: 100%;
        }

        .zi-vreme {
            display: flex;
            flex-direction: column;
            align-items: center;
            flex: 1;
            min-width: 45px;
            font-size: 0.8rem;
        }

        .t-noapte {
            color: #94a3b8;
            font-size: 0.75rem;
        }

        .slider-controls {
            position: absolute;
            top: 15px;
            right: 15px;
            display: flex;
            gap: 8px;
            z-index: 10;
        }

        .btn-scroll {
            width: 32px;
            height: 32px;
            border-radius: 50%;
            border: 1px solid #ddd;
            background: white;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .btn-inima {
            background: rgba(255, 255, 255, 0.1);
            border: 1px solid white;
            width: 42px;
            height: 42px;
            display: flex;
            justify-content: center;
            align-items: center;
            border-radius: 50%;
            color: white;
            cursor: pointer;
            transition: 0.3s;
        }

        .btn-inima.activ {
            color: #ff4757;
            border-color: #ff4757;
        }

        .recenzie-card {
            background: #f8fafc;
            padding: 10px;
            border-radius: 8px;
            margin-bottom: 8px;
            font-size: 0.85rem;
            border-left: 3px solid #3b82f6;
            color: #333;
        }

        .btn-tema {
            background: rgba(255, 255, 255, 0.2);
            border: none;
            font-size: 1.2rem;
            cursor: pointer;
            border-radius: 50%;
            width: 40px;
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
        }
    </style>
</head>

<body class="bg-hero">
    <nav class="nav-superioara glass-nav">
        <a class="nav-link" href="inceput.php">Acasa</a>
        <a class="nav-link" href="favorite.html">Favorite</a>
        <button id="toggleDarkMode" class="btn-tema">🌙</button>
    </nav>

    <main class="continut-principal">
        <div class="header-titlu" style="display:flex; align-items:center; gap:20px; justify-content:center;">
            <h1><?php echo $oras['nume']; ?></h1>
            <button id="btnInimaDinamica" class="btn-inima" onclick="toggleFavorit('<?php echo $oras['nume']; ?>', '<?php echo $oras['tara_nume']; ?>', '<?php echo $oras['imagine_fundal']; ?>', '<?php echo $oras['cale_imagine_steag']; ?>', '<?php echo $oras['capitala']; ?>')">
                <i class="fa-regular fa-heart"></i>
            </button>
        </div>

        <div class="bara-cautare">
            <form action="oras.php" method="GET" class="cautare-inner glass-pill">
                <i class="fa-solid fa-magnifying-glass ico-cauta"></i>
                <input type="text" name="nume_oras" placeholder="Caută un oraș..." required>
                <button type="submit" class="btn-exploreaza">Explorează</button>
            </form>
        </div>

        <div class="container-info-vreme">
            <div class="glass-card card-detalii-oras" style="position: relative; padding-top: 50px;">
                <div class="slider-controls">
                    <button class="btn-scroll" onclick="scrollHoteluri(-250)"><i class="fa-solid fa-chevron-left"></i></button>
                    <button class="btn-scroll" onclick="scrollHoteluri(250)"><i class="fa-solid fa-chevron-right"></i></button>
                </div>
                <div id="hotelSlider" class="hoteluri-wrapper hide-scrollbar" style="display: flex; gap: 15px; overflow-x: auto; scroll-behavior: smooth;">
                    <?php while ($h = $hoteluri->fetch_assoc()): ?>
                        <div onclick="incarcaHotel(<?php echo $h['id']; ?>, this)" class="hotel-card-ajax card-hotel glass-card" style="min-width: 180px; padding: 12px; flex-shrink: 0; cursor:pointer;">
                            <img src="<?php echo $h['imagine']; ?>" style="width:100%; height:85px; object-fit:cover; border-radius:8px;">
                            <h4 style="margin: 8px 0 4px 0; font-size: 0.9rem;"><?php echo $h['nume']; ?></h4>
                            <div style="font-size: 0.8rem;"><?php echo str_repeat('⭐', $h['stele']); ?></div>
                            <span style="font-size: 0.85rem;">€<?php echo $h['pret_per_noapte']; ?></span>
                        </div>
                    <?php endwhile; ?>
                </div>
            </div>

            <div class="card-vreme glass-card bg-alb" style="padding: 20px;">
                <h2 style="font-size: 1.1rem; margin: 0;">Vremea (7 Zile)</h2>
                <div class="prognoza-7-zile">
                    <?php $zile = ['Dum', 'Lun', 'Mar', 'Mie', 'Joi', 'Vin', 'Sam'];
                    foreach ($zile as $zi): ?>
                        <div class="zi-vreme"><span><?php echo $zi; ?></span><img src="https://openweathermap.org/img/wn/01d.png" width="30">
                            <div><b>22°</b><br><span class="t-noapte">14°</span></div>
                        </div>
                    <?php endforeach; ?>
                </div>
            </div>
        </div>

        <div id="detaliiHotelDinamice" class="full-width-container"></div>
    </main>
    <div id="toastNotificare" class="toast"></div>
    <script src="script.js"></script>
</body>

</html>