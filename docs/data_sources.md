# agriX Data Integrity & API Documentation

This document outlines the authentic data sources and AI models powering the **agriX** ecosystem.

## 1. Weather & Environmental Data
- **Provider**: [Open-Meteo](https://open-meteo.com/)
- **Data Type**: Actual real-time and 7-day forecast data.
- **Model**: Seamless interpolation from global weather models (GFS, ECMWF, ICON).
- **Update Frequency**: Every hour.
- **Usage**: Powers the Weather Dashboard, Risk Forecast, and Smart Alerts.

## 2. Crop Disease Diagnosis (Computer Vision)
- **Model**: `linkanjarad/mobilenet_v2_1.0_224-plant-disease-identification`
- **Platform**: [HuggingFace Inference API](https://huggingface.co/linkanjarad/mobilenet_v2_1.0_224-plant-disease-identification)
- **Data Type**: Specialized Convolutional Neural Network (CNN) trained on thousands of plant disease images.
- **Accuracy**: High confidence in detecting 38+ classes of diseases across various crops.

## 3. agriX Brain (Agentic Reasoning)
- **Model**: `llama-3.3-70b-versatile`
- **Platform**: [Groq Cloud](https://groq.com/)
- **Architecture**: A **Tri-Agent Reasoning Orchestrator** pattern.
- **Logic**: Synthesizes real data from the Agronomist (Diagnosis), Meteorologist (Weather), and Strategist (Market) modules to provide unified agricultural directives.

## 4. Market & Trading Data
- **Trends**: Simulated market indices based on regional seasonal averages.
- **Community Listings**: Actual real-time data from the **agriX** user base, stored and indexed in **Firebase Firestore**.

## 5. Helpful Resources
- **Videos**: Deep links to the YouTube Search API for diagnostic treatment videos.
- **Products**: Direct indexing to the Amazon India marketplace for recommended fertilizers and pesticides.
