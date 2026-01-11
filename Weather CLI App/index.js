import axios from "axios";
import chalk from "chalk";
import dotenv from "dotenv";

dotenv.config(); // load .env variables

const city = process.argv[2];

if (!city) {
  console.log(chalk.red("❌ Please enter a city name"));
  console.log(chalk.yellow("👉 Example: node index.js Delhi"));
  process.exit(1);
}

const API_KEY = process.env.WEATHER_API_KEY;

if (!API_KEY) {
  console.log(chalk.red("❌ API key missing. Please set it in .env file"));
  process.exit(1);
}

const URL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

async function getWeather() {
  try {
    const response = await axios.get(URL);
    const data = response.data;

    console.log(chalk.blue.bold(`\n🌍 Weather in ${data.name}`));
    console.log(chalk.green(`🌡️ Temperature: ${data.main.temp} °C`));
    console.log(chalk.cyan(`☁️ Condition: ${data.weather[0].description}`));
  } catch (error) {
    console.log(chalk.red("\n❌ City not found or API error"));
  }
}

getWeather();
