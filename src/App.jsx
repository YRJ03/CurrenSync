import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import ConverterCard from "./components/ConverterCard.jsx";
import { fetchCurrency, fetchCountryFlag } from "./api/APIs.js";
import Footer from "./components/Footer.jsx";

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");

  const [countryFirst, setCountryFirst] = useState("USD");
  const [countrySecond, setCountrySecond] = useState("INR"); 

  const [firstCountryFlag, setFirstCountryFlag] = useState(null);
  const [secondCountryFlag, setSecondCountryFlag] = useState(null);

  const [amountFirst, setAmountFirst] = useState(1);
  const [amountSecond, setAmountSecond] = useState(0);

  const [currencyRates, setCurrencyRates] = useState({});
  const [currencyList, setCurrencyList] = useState([]);

  useEffect(() => {
        document.body.className = theme;
        localStorage.setItem("theme", theme);
    }, [theme]);

  // Fetch currency rates
  useEffect(() => {
    const getRates = async () => {
      try {
        const res = await fetchCurrency(countryFirst);
        setCurrencyRates(res.data.rates);
        setCurrencyList(Object.keys(res.data.rates));
        setAmountFirst(res.data.rates[countryFirst]);
        setAmountSecond(res.data.rates[countrySecond]);
      } catch (err) {
        console.log("Error fetching currency:", err);
      }
    };
    getRates();
  }, [countryFirst]);
 
  useEffect(() => {
    const getFlag = async () => {
      try {
        const newStr = countryFirst.slice(0, -1);
        const result = await fetchCountryFlag(newStr);
        if (result.data?.length > 0) {
          setFirstCountryFlag(result.data[0].flags.png);
        }
      } catch (err) {
        console.error("Flag API error:", err);
      }
    };
    getFlag();
  }, [countryFirst]);

  useEffect(() => {
    const getFlag = async () => {
      try {
        const newStr = countrySecond.slice(0, -1);
        const result = await fetchCountryFlag(newStr);
        if (result.data?.length > 0) {
          setSecondCountryFlag(result.data[0].flags.png);
        }
      } catch (err) {
        console.error("Flag API error:", err);
      }
    };
    getFlag();
  }, [countrySecond]);

  return (
    <main className="w-screen min-h-screen flex flex-col justify-start items-center gap-2">

      <Header theme={theme} 
        setTheme={setTheme}/>
      <div className="w-[85%] flex flex-col justify-center items-center mt-20">
        { amountFirst && amountFirst && (
          <div className="px-4 py-2 mb-2 text-center">
            <h1 className="text-lg font-semibold tracking-wide">
                <span>{currencyRates[countryFirst]+" "+countryFirst} ={" "}</span>
                <span className="font-bold text-blue-600">{currencyRates[countrySecond]+" "+countrySecond}</span>
            </h1>
          </div>
        )}
        <ConverterCard
        theme={theme}
        countryFirst={countryFirst}
        setCountryFirst={setCountryFirst}
        countrySecond={countrySecond}
        setCountrySecond={setCountrySecond}
        amountFirst={amountFirst}
        setAmountFirst={setAmountFirst}
        amountSecond={amountSecond}
        setAmountSecond={setAmountSecond}
        firstCountryData={currencyList}
        secondCountryData={currencyList}
        firstCountryFlag={firstCountryFlag}
        secondCountryFlag={secondCountryFlag}
        currencyRates={currencyRates}
      />
      </div>
      <Footer />
    </main>
  );
}

export default App;
