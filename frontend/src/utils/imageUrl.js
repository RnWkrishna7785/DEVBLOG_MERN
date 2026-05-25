const getImageUrl = (image) => {

  if (!image) {
    return "https://via.placeholder.com/500x300?text=No+Image";
  }

  return image.startsWith("http")
    ? image
    : `http://localhost:5000/${image}`;
};

export default getImageUrl;