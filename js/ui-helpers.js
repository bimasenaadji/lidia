export function togglePasswordVisibility(event) {
  const clickedIcon = event.target;

  // 2. Temukan wadah induk terdekat dari ikon tersebut
  const passwordWrapper = clickedIcon.closest(".password-wrapper");

  // 3. Di dalam wadah itu, temukan elemen-elemen yang kita butuhkan
  const input = passwordWrapper.querySelector("input");
  const openEye = passwordWrapper.querySelector(".login__open-eye");
  const closeEye = passwordWrapper.querySelector(".login__close-eye");

  // 4. Jalankan logika toggle seperti yang sudah kamu buat
  const isPassword = input.type === "password";
  input.type = isPassword ? "text" : "password";

  // 5. Tampilkan/sembunyikan ikon yang relevan
  if (input.type === "text") {
    openEye.style.display = "block";
    closeEye.style.display = "none";
  } else {
    openEye.style.display = "block";
    closeEye.style.display = "block";
  }
}
