export default async function fetchGif(id) {
  const response = await fetch(
    `https://api.klipy.com/api/v1/XzqbLTfdMuoDszxa9EQbgkEKjU6HzvXNllKBCYPafATzcZgDN6ZPNUaJLkC1F5ks/gifs/${id}`,
  );
  const json = await response.json();
  if (json.result === false) {
    throw new Error(`an error occured:${json.errors.message}`);
  }
  const imgLink = json.data.file.hd.webp.url;
  return imgLink;
}
