function konversi() {
  let angka = document.getElementById("desimal").value;

  if (angka === "" || isNaN(angka)) {
    document.getElementById("hasil").innerHTML =
      "<font color='red'>Input tidak valid!</font>";

    return;
  }

  angka = parseInt(angka);

  let biner = angka.toString(2);
  let oktal = angka.toString(8);
  let heksa = angka.toString(16).toUpperCase();

  document.getElementById("hasil").innerHTML =
    "<b>Desimal :</b> " +
    angka +
    "<br><br>" +
    "<b>Biner :</b> " +
    biner +
    "<br>" +
    "<b>Oktal :</b> " +
    oktal +
    "<br>" +
    "<b>Heksadesimal :</b> " +
    heksa;
}
