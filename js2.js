const form = document.querySelector("form");
const notifAtas = document.getElementById("notif-atas");
const notifBawah = document.getElementById("notif-bawah");

form.addEventListener("submit", function(e){

    e.preventDefault();

    // Ambil data form berdasarkan ID & Name
    const nama = document.getElementById("nama").value;
    const alamat = document.getElementById("alamat").value;
    const tempatLahir = document.getElementById("tempat_lahir").value;
    const tanggalLahir = document.getElementById("tanggal_lahir").value;
    const noHp = document.getElementById("no_hp").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const agama = document.getElementById("agama").value;
    
    // Ambil data dari Radio Button (Jenis Kelamin & Hobi)
    const kelaminRadio = document.querySelector('input[name="kelamin"]:checked');
    const hobiRadio = document.querySelector('input[name="hobi"]:checked');
    
    const kelamin = kelaminRadio ? kelaminRadio.value : "-";
    const hobi = hobiRadio ? hobiRadio.value : "-";

    if(nama === ""){
        return;
    }

    // Membuat tampilan password menjadi titik-titik (•) di output tampilan data
    const passwordTersamar = "•".repeat(password.length);

    // POP UP ALERt
    alert("✅ Data telah dikirim!");

    // Menampilkan SEMUA data dari form ke bawah halaman
    notifBawah.innerHTML += `
        <div class="notif">
            <h3>Data Pengirim Berhasil Dikirim</h3>
            <p><strong>Nama Lengkap:</strong> ${nama}</p>
            <p><strong>Alamat:</strong> ${alamat}</p>
            <p><strong>Tempat Lahir:</strong> ${tempatLahir}</p>
            <p><strong>Tanggal Lahir:</strong> ${tanggalLahir}</p>
            <p><strong>No. HP:</strong> ${noHp}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Password:</strong> ${passwordTersamar}</p>
            <p><strong>Jenis Kelamin:</strong> ${kelamin}</p>
            <p><strong>Agama:</strong> ${agama}</p>
            <p><strong>Hobi Utama:</strong> ${hobi}</p>
        </div>
    `;

    // Reset isi form setelah sukses dikirim
    form.reset();
});

window.onload = function(){
    if(notifAtas) {
        notifAtas.innerHTML = "";
    }
};