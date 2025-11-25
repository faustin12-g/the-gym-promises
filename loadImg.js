function loadImage(url) {
  return new Promise((resolve, reject) => {
    let img = new Image();

    img.onload = () => resolve(`Image loaded: ${url}`);
    img.onerror = () => reject(`Failed to load image: ${url}`);

    img.src = url;
  });
}

loadImage("https://picsum.photos/200/300")
  .then((message) => console.log(message))
  .catch((error) => console.error(error));
