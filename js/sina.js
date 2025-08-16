function copytext() {
  var copyInput = document.getElementById("myInput");
  copyInput.select();
  try {
    document.execCommand("copy");
    alert("متن کپی شد: " + copyInput.value);
  } catch (err) {
    alert("کپی نشد!");
  }
}

  lightGallery(document.getElementById("lightgallery"), {
    plugins: [lgZoom, lgThumbnail],
    speed: 500,
  });
