import { useState, useEffect } from "react";
import swap from "../assets/swap-unscreen.gif";

export default function ConverterCard({
  theme,
  countryFirst,
  setCountryFirst,
  countrySecond,
  setCountrySecond,
  amountFirst,
  setAmountFirst,
  amountSecond,
  setAmountSecond,
  firstCountryData,
  secondCountryData,
  firstCountryFlag,
  secondCountryFlag,
  currencyRates
}) {
  const  [rotate, setRotate] = useState(0);
  const [open1, setOpen1] = useState(false);
  const [open2, setOpen2] = useState(false);

  const [search1, setSearch1] = useState("");
  const [search2, setSearch2] = useState("");

  // Filter dropdown lists
  const filtered1 =
    firstCountryData?.filter((item) =>
      item.toLowerCase().includes(search1.toLowerCase())
    ) || [];

  const filtered2 =
    secondCountryData?.filter((item) =>
      item.toLowerCase().includes(search2.toLowerCase())
    ) || [];

  // Recalculate when currencies change
  useEffect(() => {
    if (!currencyRates || !currencyRates[countrySecond]) return;

    const rate = currencyRates[countrySecond];
    setAmountSecond((amountFirst * rate).toFixed(2));
  }, [countryFirst, countrySecond]);

  // First input change
  const onChangeFirst = (value) => {
    setAmountFirst(value);
    if (!currencyRates || !currencyRates[countrySecond]) return;

    const rate = currencyRates[countrySecond];
    setAmountSecond((value * rate).toFixed(2));
  };

  // Second input change
  const onChangeSecond = (value) => {
    setAmountSecond(value);
    if (!currencyRates || !currencyRates[countrySecond]) return;

    const rate = currencyRates[countrySecond];
    setAmountFirst((value / rate).toFixed(2));
  };

  // Swap currencies
  const handleSwap = () => {
    setCountryFirst(countrySecond);
    setCountrySecond(countryFirst);
    if (rotate === 180){
      setRotate(0);
    } else {
      setRotate(180);
    }
  };

  return (
    <section
      className={`w-full flex flex-col items-center justify-center max-w-xl rounded-xl shadow-lg ${
        theme === "dark" ? "bg-gray-800" : "bg-gray-200"
      }`}
    >
      <div className="w-full md:w-[80%] p-2 flex flex-col items-center gap-4">
        
        {/* LEFT - Amount */}
        <div className="w-full p-3 rounded-lg">
          <h1 className="font-semibold mb-2">Amount</h1>

          <div className="w-full flex justify-center items-center p-1 border rounded-lg shadow-lg">
            <input
              type="number"
              value={amountFirst}
              onChange={(e) => onChangeFirst(e.target.value)}
              className="w-[70%] outline-none border-none px-3 py-2 appearance-none"
            />

            {/* Dropdown 1 */}
            <div className="relative w-[45%] md:w-[30%] cursor-pointer">
              <div
                onClick={() => {
                  setOpen1(!open1);
                  if (open2) setOpen2(false);
                }}
                className="flex gap-2 items-center ml-3"
              >
                <img
                  src={firstCountryFlag}
                  className="w-7 h-5 object-cover rounded-sm"
                />
                <h2 className="font-mono font-bold">{countryFirst}</h2>
              </div>

              {open1 && (
                <div
                  className={`scrollbar absolute w-full h-35 mt-4 rounded-md shadow-lg z-20 overflow-hidden border ${
                    theme === "dark"
                      ? "bg-gray-700 border-gray-600"
                      : "bg-white border-gray-300"
                  }`}
                >
                  {/* Search box */}
                  <div
                    className={`sticky top-0 border-b ${
                      theme === "dark"
                        ? "bg-gray-700 border-gray-600"
                        : "bg-white border-gray-300"
                    }`}
                  >
                    <input
                      type="text"
                      placeholder="Search..."
                      value={search1}
                      onChange={(e) => setSearch1(e.target.value)}
                      className={`w-full px-3 py-1 rounded-t-md outline-none border ${
                        theme === "dark"
                          ? "bg-gray-800 border-gray-600 text-white"
                          : "bg-gray-100 border-gray-300"
                      }`}
                    />
                  </div>

                  {/* List */}
                  <ul className="max-h-26 overflow-y-auto">
                    {filtered1.length ? (
                      filtered1.map((item) => (
                        <li
                          key={item}
                          onClick={() => {
                            setCountryFirst(item);
                            setOpen1(false);
                            setSearch1("");
                          }}
                          className="px-4 py-2 cursor-pointer hover:bg-blue-500 hover:text-white transition"
                        >
                          {item}
                        </li>
                      ))
                    ) : (
                      <li className="px-4 py-2 text-gray-500">No results</li>
                    )}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* SWAP Button */}
        <div className="flex justify-center rotate-90 mt-6">
          <img
            src={swap}
            onClick={handleSwap}
            className={`w-10 h-10 rotate-${rotate} p-1 cursor-pointer active:scale-90 transition rounded-full ${
              theme === "light" ? "bg-blue-800" : "bg-green-800"
            }`}
          />
        </div>

        {/* RIGHT - Converted To */}
        <div className="w-full p-3 rounded-lg">
          <h1 className="font-semibold mb-2">Converted To</h1>

          <div className="w-full flex justify-center items-center p-1 border rounded-lg shadow-lg">
            <input
              type="number"
              value={amountSecond}
              onChange={(e) => onChangeSecond(e.target.value)}
              className="w-[70%] outline-none px-3 py-2"
            />

            {/* Dropdown 2 */}
            <div className="relative w-[45%] md:w-[30%] cursor-pointer">
              <div
                onClick={() => {
                  setOpen2(!open2);
                  if (open1) setOpen1(false);
                }}
                className="flex gap-2 items-center ml-3"
              >
                <img
                  src={secondCountryFlag}
                  className="w-7 h-5 object-cover rounded-sm"
                />
                <h2 className="font-mono font-bold">{countrySecond}</h2>
              </div>

              {open2 && (
                <div
                  className={`scrollbar absolute w-full h-35 mt-4 rounded-md shadow-lg z-20 overflow-hidden border ${
                    theme === "dark"
                      ? "bg-gray-700 border-gray-600"
                      : "bg-white border-gray-300"
                  }`}
                >
                  {/* Search box */}
                  <div
                    className={`sticky top-0 border-b ${
                      theme === "dark"
                        ? "bg-gray-700 border-gray-600"
                        : "bg-white border-gray-300"
                    }`}
                  >
                    <input
                      type="text"
                      placeholder="Search..."
                      value={search2}
                      onChange={(e) => setSearch2(e.target.value)}
                      className={`w-full px-3 py-1 rounded-t-md outline-none border ${
                        theme === "dark"
                          ? "bg-gray-800 border-gray-600 text-white"
                          : "bg-gray-100 border-gray-300"
                      }`}
                    />
                  </div>

                  {/* List */}
                  <ul className="max-h-26 overflow-y-auto">
                    {filtered2.length ? (
                      filtered2.map((item) => (
                        <li
                          key={item}
                          onClick={() => {
                            setCountrySecond(item);
                            setOpen2(false);
                            setSearch2("");
                          }}
                          className="px-4 py-2 cursor-pointer hover:bg-blue-500 hover:text-white transition"
                        >
                          {item}
                        </li>
                      ))
                    ) : (
                      <li className="px-4 py-2 text-gray-500">No results</li>
                    )}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
