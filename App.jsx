import axios from "axios";
import { useFormik } from "formik";
import { useState } from "react";
import "./App.css"; 

const App = () => {
  const [joke, setJoke] = useState("");

  const formik = useFormik({
    initialValues: {
      categories: ["Any"],
      flagsBlacklist: [],
      responseFormat: "JSON",
      jokeType: ["single", "twopart"],
      searchString: "",
    },
    onSubmit: async (values) => {
      const categories =
        values.categories.includes("Any") || values.categories.length === 0
          ? "Any"
          : values.categories.join(",");

      const blacklistFlags =
        values.flagsBlacklist.length > 0
          ? `&blacklistFlags=${values.flagsBlacklist.join(",")}`
          : "";

      const jokeType =
        values.jokeType.length > 0 ? `&type=${values.jokeType.join(",")}` : "";

      const searchString = values.searchString
        ? `&contains=${values.searchString}`
        : "";

      const url = `https://v2.jokeapi.dev/joke/${categories}?${blacklistFlags}${jokeType}${searchString}`;

      try {
        const response = await axios.get(url);

        if (response.data.type === "single") {
          setJoke(response.data.joke);
        } else {
          setJoke(`${response.data.setup} ... ${response.data.delivery}`);
        }
      } catch (error) {
        setJoke("Oops! Could not fetch a joke.");
      }
    },
  });

  const categories = ["Programming", "Misc", "Dark", "Pun", "Spooky", "Christmas"];
  const flags = ["nsfw", "religious", "political", "racist", "sexist", "explicit"];
  const formats = ["JSON", "Plain Text"];

  const handleCheckboxChange = (e, field) => {
    const { value, checked } = e.target;
    let newValues = [...formik.values[field]];

    if (checked) {
      if (field === "categories") {
        newValues = newValues.filter((c) => c !== "Any");
      }
      newValues.push(value);
    } else {
      newValues = newValues.filter((item) => item !== value);
    }

    formik.setFieldValue(field, newValues);
  };

  return (
    <div className="container">
      <form onSubmit={formik.handleSubmit} className="form">
        <h3>Select category / categories:</h3>

        <div className="form-group">
          <label>
            <input
              type="radio"
              name="categories"
              value="Any"
              checked={formik.values.categories.includes("Any")}
              onChange={() => formik.setFieldValue("categories", ["Any"])}
            />
            Any
          </label>
        </div>

        <div className="form-group">
          <label>Custom:</label>
          <div className="checkbox-group">
            {categories.map((category) => (
              <label key={category}>
                <input
                  type="checkbox"
                  name="categories"
                  value={category}
                  checked={formik.values.categories.includes(category)}
                  onChange={(e) => handleCheckboxChange(e, "categories")}
                />
                {category}
              </label>
            ))}
          </div>
        </div>

        <label>Select flags to blacklist:</label>
        <div className="checkbox-group">
          {flags.map((flag) => (
            <label key={flag}>
              <input
                type="checkbox"
                name="flagsBlacklist"
                value={flag}
                checked={formik.values.flagsBlacklist.includes(flag)}
                onChange={(e) => handleCheckboxChange(e, "flagsBlacklist")}
              />
              {flag}
            </label>
          ))}
        </div>

        <h3>Select response format:</h3>
        <div className="radio-group">
          {formats.map((format) => (
            <label key={format}>
              <input
                type="radio"
                name="responseFormat"
                value={format}
                checked={formik.values.responseFormat === format}
                onChange={() => formik.setFieldValue("responseFormat", format)}
              />
              {format}
            </label>
          ))}
        </div>

        <label>Select at least one joke type:</label>
        <div className="checkbox-group">
          <label>
            <input
              type="checkbox"
              name="jokeType"
              value="single"
              checked={formik.values.jokeType.includes("single")}
              onChange={(e) => handleCheckboxChange(e, "jokeType")}
            />
            Single
          </label>
          <label>
            <input
              type="checkbox"
              name="jokeType"
              value="twopart"
              checked={formik.values.jokeType.includes("twopart")}
              onChange={(e) => handleCheckboxChange(e, "jokeType")}
            />
            TwoPart
          </label>
        </div>

        <div className="form-group">
          <h3>Search for a joke:</h3>
          <input
            id="searchString"
            type="text"
            placeholder="(optional)"
            {...formik.getFieldProps("searchString")}
          />
        </div>

        <button type="submit" className="btn">
          Get Joke
        </button>
      </form>

      <div className="joke-output">
        <h2>{joke}</h2>
      </div>
    </div>
  );
};

export default App;
