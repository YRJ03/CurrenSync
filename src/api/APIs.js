import axios from "axios";

export const fetchCurrency = (country) => {
  return axios.get(`https://api.exchangerate-api.com/v4/latest/${country.toUpperCase()}`);
};

export const fetchCountryFlag = async (currencyCode) => {
  return await axios.get(
    `https://restcountries.com/v3.1/alpha/${currencyCode}`
  );
};