function publicAsset(path) {
  return `${import.meta.env.BASE_URL}${path}`;
}

export default publicAsset;
