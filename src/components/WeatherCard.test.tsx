import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { WeatherData } from "../types/weather";
import { WeatherCard } from "./WeatherCard";

const weather: WeatherData = {
  location: {
    id: 1,
    name: "São Paulo",
    latitude: -23.55,
    longitude: -46.63,
    country: "Brasil",
    country_code: "BR",
    admin1: "São Paulo",
  },
  current: {
    temperature_2m: 24,
    apparent_temperature: 25,
    weather_code: 1,
    wind_speed_10m: 10,
    relative_humidity_2m: 62,
  },
  daily: {
    time: [
      "2026-12-18",
      "2026-12-19",
      "2026-12-20",
      "2026-12-21",
      "2026-12-22",
      "2026-12-23",
      "2026-12-24",
    ],
    temperature_2m_max: [29, 28, 27, 30, 26, 31, 25],
    temperature_2m_min: [18, 17, 16, 19, 15, 20, 14],
    weather_code: [0, 1, 2, 3, 45, 61, 95],
  },
};

describe("WeatherCard", () => {
  it("CA2.1-CA2.4: apresenta os dados observáveis do clima atual", () => {
    render(<WeatherCard data={weather} />);

    const card = screen.getByLabelText("Clima atual para São Paulo");
    expect(card).toHaveTextContent("24°C");
    expect(card).toHaveTextContent("Sensação: 25°C");
    expect(card).toHaveTextContent("Principalmente limpo");
    expect(card).toHaveTextContent("Vento: 10 km/h");
    expect(card).toHaveTextContent("Umidade: 62%");
  });

  it("CA5.1-CA5.3: apresenta sete dias com máxima, mínima e condição WMO", () => {
    render(<WeatherCard data={weather} />);

    const forecast = screen.getByLabelText("Previsão de 7 dias para São Paulo");
    const entries = within(forecast).getAllByRole("listitem");

    expect(entries).toHaveLength(7);

    const expectedDates = weather.daily.time;
    const expectedMaxima = weather.daily.temperature_2m_max;
    const expectedMinima = weather.daily.temperature_2m_min;
    const expectedDescriptions = [
      "Céu limpo",
      "Principalmente limpo",
      "Parcialmente nublado",
      "Encoberto",
      "Névoa",
      "Chuva fraca",
      "Tempestade",
    ];

    entries.forEach((entry, index) => {
      expect(entry).toHaveTextContent(expectedDates[index]);
      expect(entry).toHaveTextContent(`Máxima: ${expectedMaxima[index]}°C`);
      expect(entry).toHaveTextContent(`Mínima: ${expectedMinima[index]}°C`);
      expect(entry).toHaveTextContent(expectedDescriptions[index]);
      expect(
        within(entry).getByRole("img", { name: expectedDescriptions[index] }),
      ).toBeInTheDocument();
    });
  });
});
