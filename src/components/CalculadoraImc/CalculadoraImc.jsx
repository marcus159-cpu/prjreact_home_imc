import React, { useState, useEffect } from "react";
import { FaWeight, FaRulerVertical, FaLanguage } from "react-icons/fa";
import { MdCalculate } from "react-icons/md";
import { languageContent } from "./content.js";

const CalculadoraImc = () => {
  const [metric, setMetric] = useState("metric");
  const [language, setLanguage] = useState("PT-BR");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    // Animação de entrada do card
    setIsMounted(true);
  }, []);

  const content = languageContent[language];

  const calculateBmi = (e) => {
    e.preventDefault();

    if (
      !height ||
      !weight ||
      isNaN(parseFloat(height)) ||
      isNaN(parseFloat(weight))
    ) {
      alert("Por favor, insira valores válidos para altura e peso.");
      return;
    }

    let heightValue = parseFloat(height);
    let weightValue = parseFloat(weight);
    let calculatedBmi;

    if (metric === "metric") {
      calculatedBmi = (weightValue / (heightValue * heightValue)).toFixed(2);
    } else {
      const [feet, inches] = height.toString().split(".").map(parseFloat);
      const totalInches = feet * 12 + (inches || 0);

      calculatedBmi = (
        (703 * weightValue) /
        (totalInches * totalInches)
      ).toFixed(2);
    }

    setBmi(calculatedBmi);
  };

  const clearFields = () => {
    setHeight("");
    setWeight("");
    setBmi(null);
  };

  const handleInputChange = (value, field) => {
    let cleanedValue = value.replace(/[^0-9.]/g, "");
    const parts = cleanedValue.split(".");

    if (parts.length > 2) {
      cleanedValue = `${parts[0]}.${parts.slice(1).join("")}`;
    }

    if (
      field === "height" &&
      metric === "metric" &&
      cleanedValue.length === 2 &&
      !cleanedValue.includes(".")
    ) {
      cleanedValue = `${cleanedValue[0]}.${cleanedValue[1]}`;
    }

    if (
      field === "height" &&
      metric === "imperial" &&
      cleanedValue.length === 2 &&
      !cleanedValue.includes(".")
    ) {
      cleanedValue = `${cleanedValue[0]}.${cleanedValue[1]}`;
    }

    field === "height" ? setHeight(cleanedValue) : setWeight(cleanedValue);
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4 overflow-hidden">
      <div
        className={`w-full max-w-md bg-gray-800 shadow-2xl rounded-2xl p-8 space-y-6 transition-all duration-700 ease-out ${
          isMounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-white">{content.title}</h1>
          <div className="flex items-center space-x-2 p-1 bg-gray-700 rounded-full">
            <FaLanguage className="text-gray-400 ml-2" />
            <button
              onClick={() => setLanguage("PT-BR")}
              className={`px-3 py-1 text-sm rounded-full transition ${
                language === "PT-BR"
                  ? "bg-indigo-600 text-white shadow"
                  : "text-gray-300"
              }`}
            >
              PT-BR
            </button>
            <button
              onClick={() => setLanguage("ENG")}
              className={`px-3 py-1 text-sm rounded-full transition ${
                language === "ENG"
                  ? "bg-indigo-600 text-white shadow"
                  : "text-gray-300"
              }`}
            >
              ENG
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => {
              setMetric("metric");
              clearFields();
            }}
            className={`p-4 rounded-lg text-center font-semibold transition-all duration-300 transform hover:-translate-y-1 ${
              metric === "metric"
                ? "bg-indigo-600 text-white shadow-md"
                : "bg-gray-700 text-gray-300 hover:bg-gray-600"
            }`}
          >
            {content.metric}
          </button>
          <button
            onClick={() => {
              setMetric("imperial");
              clearFields();
            }}
            className={`p-4 rounded-lg text-center font-semibold transition-all duration-300 transform hover:-translate-y-1 ${
              metric === "imperial"
                ? "bg-indigo-600 text-white shadow-md"
                : "bg-gray-700 text-gray-300 hover:bg-gray-600"
            }`}
          >
            {content.imperial}
          </button>
        </div>

        <form onSubmit={calculateBmi} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-300">
              {content.height}
            </label>
            <div className="relative mt-1">
              <FaRulerVertical className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={height}
                onChange={(e) => handleInputChange(e.target.value, "height")}
                placeholder={
                  metric === "metric"
                    ? content.heightPlaceholderMetric
                    : content.imperialPlaceholderMetric
                }
                className="w-full pl-10 pr-12 py-3 bg-gray-700 text-white border border-gray-600 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-300"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                {metric === "metric"
                  ? content.metricUnits.height
                  : content.imperialUnits.height}
              </span>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-300">
              {content.weight}
            </label>
            <div className="relative mt-1">
              <FaWeight className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={weight}
                onChange={(e) => handleInputChange(e.target.value, "weight")}
                placeholder={
                  metric === "metric"
                    ? content.weightPlaceholderMetric
                    : content.imperialPlaceholderMetric
                }
                className="w-full pl-10 pr-12 py-3 bg-gray-700 text-white border border-gray-600 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-300"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                {metric === "metric"
                  ? content.metricUnits.weight
                  : content.imperialUnits.weight}
              </span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full flex justify-center items-center gap-2 bg-purple-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-purple-700 transition-all duration-300 shadow-md transform hover:-translate-y-1 active:translate-y-0"
          >
            <MdCalculate size={20} />
            {content.calculate}
          </button>
        </form>

        <div
          className={`transition-all duration-500 ease-in-out ${
            bmi ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
          }`}
        >
          {bmi && (
            <div className="text-center bg-gray-700 p-6 rounded-lg border border-gray-600">
              <p className="text-lg text-gray-300">{content.yourBmi}:</p>
              <p className="text-5xl font-extrabold text-indigo-400">{bmi}</p>
              <button
                onClick={clearFields}
                className="mt-4 text-sm text-gray-400 hover:text-gray-200 transition-colors"
              >
                {content.clear}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CalculadoraImc;
