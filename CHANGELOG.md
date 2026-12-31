# Changelog

All notable changes to this project are documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/).

## [0.10.1] - 2026-12-31

- The moving pulses pass behind the heat pump, the car and other blocks that stand in front of their wire.

## [0.10.0] - 2026-12-31

- Players stay in the list while they are paused, marked with a pause sign, also those that turn idle but keep the title.

## [0.9.0] - 2026-12-31

- What is playing is shown with its cover, or with the icon of the player if there is none.

## [0.8.2] - 2026-12-31

- Closed blinds are much darker, in the house and on the floors, and windows are bluer in the dark theme.

## [0.8.1] - 2026-12-31

- What no meter sees takes its place among the consumers, by its amount.
- Half the space between the list and the ring chart in a panel view.

## [0.8.0] - 2026-12-31

- In a panel view the list takes its size from the page, whatever the screen. `list_size` makes it larger or smaller.

## [0.7.0] - 2026-12-31

- In a panel view the card is as high as the page, and the ring chart sits at the bottom.
- Larger type in the list on a large wall tablet, larger labels in a large scene.

## [0.6.1] - 2026-12-31

- The list beside the scene starts one line lower, with more room above the ring chart.
- The consumers show their unit.

## [0.6.0] - 2026-12-31

- `consumers` adds a ring chart of today's largest consumers, with the rest and what no meter sees.
- The list beside the scene starts at the top.

## [0.5.0] - 2026-12-31

- `rooms_by_floor` shows one line per floor with the average temperature of its rooms instead of every room.
- `media` lists what is playing. Speakers that play together appear once.

## [0.4.1] - 2026-12-29

- A bare `y` in the YAML of `house` is understood. Home Assistant reads it as "yes", which stopped the card with
  "plot or cellar cannot be drawn".

## [0.4.0] - 2026-12-29

First public version.

- Isometric Home Card: a house with garden, two solar arrays, grid, battery, heat pump and car, with live energy
  flows, windows that show lights and blinds, weather, and a list of rooms and other values. The house comes from
  the configuration; without one the card shows an invented house.
- Isometric Floor Card: one floor, cut open, drawn from a floor plan in the configuration, with temperatures, lights,
  blinds and devices to tap.
- A click on a floor of the house opens its page.
