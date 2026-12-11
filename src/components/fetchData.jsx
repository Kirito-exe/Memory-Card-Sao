export default async function fetchGif(id) {
  try {
    const response = await fetch(
      `https://api.klipy.com/api/v1/XzqbLTfdMuoDszxa9EQbgkEKjU6HzvXNllKBCYPafATzcZgDN6ZPNUaJLkC1F5ks/gifs/${id}`,
    );
    const json = await response.json();
    const imgLink = json.data.file.hd.webp.url;
    return imgLink
  } catch (error) {
    console.error(error);
  }
}


