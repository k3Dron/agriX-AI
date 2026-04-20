# agriX Feature Connectivity Graph

The following diagram visualizes the data flow and interconnectivity between the core modules of the **agriX** ecosystem.

```mermaid
graph TD
    %% User Entry & Context
    U[Farmer Dashboard] --> C[agriX Brain Orchestrator]
    U --> SH[Sensor Hub]
    
    %% Agentic Data Sources
    subgraph "agriX Brain Perspectives"
        direction TB
        A[Agronomist Agent]
        M[Meteorologist Agent]
        S[Market Strategist Agent]
    end
    
    %% API Connectivity
    SH -- "Soil/IoT Data" --> C
    W[Open-Meteo API] -- "Actual Weather" --> M
    D[HuggingFace API] -- "Plant Diagnosis" --> A
    MK[Firestore Market] -- "Listing Trends" --> S
    
    %% Inter-Module Flows
    C -- "Unified Directive" --> U
    A -- "Disease Alerts" --> CL[Community Alerts]
    M -- "Irrigation Tips" --> AD[Advisory Center]
    S -- "Sell Recommendation" --> MP[Market Place]
    
    %% Global State
    GS[(App Store / i18n)] --- U
    GS --- C
```

## Data Flow Breakdown

1.  **agriX Brain**: The central orchestrator (LLM) that "consults" specialized agents.
2.  **Sensor Hub**: Collects real-time environmental data to feed into the Meteorologist agent.
3.  **Diagnosis (Vision Agent)**: Uses a pretrained CNN model from HuggingFace to identify diseases, which then alerts the Agronomist agent.
4.  **Market State**: Synchronizes community listings via Firestore to guide the Market Strategist agent.
5.  **Multilingual Engine**: A global `i18n` layer ensuring all agentic directives are available in English, Hindi, Telugu, and Tamil.
