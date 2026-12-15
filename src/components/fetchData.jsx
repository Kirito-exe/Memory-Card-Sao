export default async function fetchGif(id) {
  try {
    const response = await fetch(
      `https://api.klipy.com/api/v1/dIcGKPi7DMrOlHq54UwUzMa27n3ql6bL5AK2A8CzPsD8v9cBMMfS0MdtypCbIVxN/gifs/${id}`,
    );
    if (!response.ok) {
      throw new Error("error occured");
    }
    const json = await response.json();
    const imgLink = json.data.file.hd.webp.url;
    return imgLink;
  } catch (error) {
    console.clear();
    throw new Error("too many api calls", { cause: error });
  }
}
