export const checkLocalStorage = () => {
  let kalv1token = null;
  try {
    kalv1token = JSON.parse(localStorage.getItem("kalv1token"));
  } catch (error) {
    kalv1token = null;
  }

  return kalv1token;
};
