# Honda Log

A small garage app for keeping track of your vehicles, built with React and TypeScript. The user interface is in Hungarian.

## Features

- Add, edit and delete vehicles (brand, model, year, type)
- Three vehicle types: car, motorcycle and trailer
- Data is saved in the browser with localStorage, so no backend is needed
- Responsive layout

## Tech stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- ESLint

## Getting started

```bash
npm install
npm run dev
```

Other scripts:

```bash
npm run build    # type check and production build
npm run lint     # run ESLint
npm run preview  # serve the production build locally
```

## Project structure

```text
src/
  App.tsx                  main screen and vehicle state
  hooks/useLocalStorage.ts reusable localStorage hook
  features/vehicles/
    api/                   mocked data layer (not connected to the UI yet)
    components/            VehicleCard and VehicleForm
    hooks/                 useVehicles with loading, success and error states
    types/                 shared vehicle types
```

## Status

Work in progress. Vehicle management works. Next steps:

- Connect the UI to the data layer and unify the vehicle types
- Add a service log for each vehicle (date, mileage, work done, cost)
