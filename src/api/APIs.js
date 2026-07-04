import axios from "axios";

export const fetchCurrency = (country) => {
  return axios.get(`https://api.exchangerate-api.com/v4/latest/${country.toUpperCase()}`);
};

export const fetchCountryFlag = async (countryCode) => {
  return await axios.get(
    `https://flagcdn.com/48x36/${countryCode.toLowerCase()}.png`,
    {
      responseType: "blob",
    }
  );
};