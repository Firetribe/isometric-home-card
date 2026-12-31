# Isometric Home Card

A Home Assistant dashboard card that shows a whole house as a small isometric scene: two solar
arrays, battery, heat pump, car, lights and blinds, with live energy flows. In the style of the
[Home Flow Card](https://github.com/flixlix/flixlix-cards), and a companion to the
[Isometric Heat Pump Card](https://github.com/Firetribe/isometric-heatpump-card).

![Sunny day, light theme](https://raw.githubusercontent.com/Firetribe/isometric-home-card/main/assets/day.png)
![Evening, dark theme](https://raw.githubusercontent.com/Firetribe/isometric-home-card/main/assets/evening-dark.png)

## What it shows

Without further configuration the scene is an invented house. Describe your own with the option `house`:
walls, roofs, windows, garden, wires and labels all come from your configuration, so the shape of your
home stays with you.

- **Energy flows** from the roof array, the array on the garden shed, the grid and the battery to the
  house, the heat pump and the car. More power makes the pulses quicker. Consumers take the colour of
  the source that supplies most of the house at the moment.
- **Windows** glow while a light is on in their room and show how far the blinds are down.
- **Cellar** with the battery's level, and the washing machine turning while it runs.
- **Car** beside the house while it is at home, with its cable when it is plugged in.
- **Weather**: rain and snow; the lawn sprinklers show running irrigation.
- **Rooms and other values** in a list beside the scene, or below it on narrow screens.

Click a value to open the entity's details. Anything you leave out of the configuration is left out of
the card. On a phone the scene shows only values and names.

## Floor pages

The same download brings a second card, `custom:isometric-floor-card`. It shows one floor, cut open,
drawn from your own floor plan, and is meant for one dashboard page per floor. A click on a floor of
the house opens its page.

![One floor](https://raw.githubusercontent.com/Firetribe/isometric-home-card/main/assets/floor.png)

- A room's floor glows while its lights are on; panes show how far the blinds are down.
- A tap on a light switches it. Everything else opens its details, and so does a long press on a light.
- Blinds have buttons for up, stop and down, and one button turns off all lights of the floor.
- On a phone the picture shows only names and temperatures; the buttons are in the list below it.

## Installation

**HACS:** open *⋮ → Custom repositories*, add
`https://github.com/Firetribe/isometric-home-card` with type **Dashboard**, then download
"Isometric Home Card" and reload the browser.

**Manual:** copy `dist/isometric-home-card.js` to `/config/www/` and add
`/local/isometric-home-card.js` as a dashboard resource of type *JavaScript module*.

The card needs space: use it in a view of type *Panel*, there it fills the height of the page. [`examples/dashboard.yaml`](examples/dashboard.yaml)
is a complete dashboard to start from.

## Configuration

| Option | Default | Description |
|--------|---------|-------------|
| `title` | – | Card title |
| `animate` | `true` | `false` stops all movement |
| `low_power` | `false` | `true` moves at about 12 frames a second, for older tablets and wall displays |
| `invert` | – | `grid` and/or `battery_power`, if the sensor counts the other way round |
| `names` | – | Own label names: `pv_roof`, `pv_shed`, `load`, `import`, `export`, `grid`, `battery`, `heatpump`, `hot_water`, `car`, `outdoor` |
| `entities` | – | See below |
| `stats` | – | More values for the list, see below |
| `rooms` | – | Rooms with their windows, see below |
| `rooms_by_floor` | `false` | One line per floor with the average temperature of its rooms, instead of a line per room. A click opens the floor's page |
| `media` | – | Media players to show while they play or are paused, see below |
| `consumers` | – | Ring chart of the largest consumers, see below |
| `list_size` | `1` | In a panel view the list follows the size of the page by itself; `1.1` makes it 10 % larger, `0.9` smaller |
| `floors` | – | Pages to open with a click on a floor, see below |
| `house` | invented house | The house itself, see [Your own house](#your-own-house) |

### `entities`

| Entity | Meaning |
|--------|---------|
| `pv_roof`, `pv_shed` | Solar power of the two arrays |
| `pv_roof_today`, `pv_shed_today` | Their energy today |
| `grid` | Grid power, positive from the grid, negative to the grid |
| `grid_import_today`, `grid_export_today` | Energy from and to the grid today |
| `battery_power` | Battery power, positive while discharging, negative while charging |
| `battery_level` | Battery level in % |
| `load`, `load_today` | Consumption of the whole house |
| `heatpump`, `heatpump_status` | The heat pump's electrical power and status |
| `heatpump_running` | Turns the fan. Without it the fan turns from 200 W |
| `hot_water` | Hot water temperature |
| `wallbox` | Charging power |
| `car_level`, `car_range` | The car's battery level and range |
| `car_home` | Shows the car while `home` or `on`. Without it the car is always there |
| `car_plugged` | Charging cable plugged in |
| `outdoor`, `weather` | Outdoor temperature and weather |
| `washer`, `irrigation` | Washing machine and irrigation running |

Flows below 20 W are not drawn.

### `stats`

A list of entities, or of objects with `entity`, `name`, `icon`, `group` (a heading) and `when`. With
`when` the row only appears while the entity has that state, or one of a list of states:

```yaml
stats:
  - sensor.water_today
  - entity: lock.cellar_door
    name: Cellar door
    icon: mdi:lock-open-variant
    when: unlocked
```

### `rooms`

```yaml
rooms:
  - name: Bedroom
    floor: First floor              # rooms are grouped by this text
    temperature: sensor.bedroom
    lights: [light.bedroom, light.bedside]
    windows:
      upper_right: cover.bedroom_garden
      side_upper:                   # a window without a blind
  - name: Study
    floor: Attic
    covers: cover.study             # blinds of windows that cannot be seen in the scene
```

The windows of the invented house are `gable`, `upper_left`, `upper_middle`, `upper_right`, `side_upper`,
`ground_left`, `patio` and `side_ground`. Your own house has the windows you give it.

### `media`

```yaml
media:
  - {entity: media_player.downstairs, name: Downstairs}   # a group first, then its speakers
  - {entity: media_player.kitchen, name: Kitchen}
  - {entity: media_player.tv, name: TV, icon: mdi:television}
```

A player is listed while it plays or is paused, with cover, title, artist and its name. Without a cover its icon is shown.
Players that turn idle soon after a pause stay in the list as long as they keep the title. The first one in the list wins:
speakers that belong to a group already shown, and players with a name already shown, are left out. So one
speaker known to Home Assistant through two integrations appears once if both entries have the same name.

### `consumers`

```yaml
consumers:
  max: 10                                    # the largest ones; the others become one piece
  untracked: sensor.untracked_energy_today   # what no meter sees, always shown
  entities:
    - {entity: sensor.fridge_energy_today, name: Fridge}
    - {entity: sensor.washer_energy_today, name: Washing machine, color: "#ff725c"}
```

Use meters that start at zero every day, and leave out any that is already part of another one. `name`
replaces the heading "Consumption today". In the style of the
[Energy Breakdown Card](https://github.com/flixlix/energy-breakdown-card).

### `floors`

```yaml
floors:
  attic: {name: Attic, path: /my-dashboard/attic}
  upper: {name: First floor, path: /my-dashboard/first-floor}
  ground: {name: Ground floor, path: /my-dashboard/ground-floor}
  cellar: {name: Cellar, path: /my-dashboard/cellar}
```

If `name` is also the `floor` of some rooms, that heading in the list becomes a link as well.

### Your own house

`house` replaces the invented house as a whole. The easiest start is `EXAMPLE_HOUSE` in
[`dist/isometric-home-card.js`](dist/isometric-home-card.js): copy it, write it as YAML and change it bit
by bit. All measures are in metres: `x` runs to the lower right of the picture, `y` to the lower left and
`z` up from the ground. The card names the part that it cannot draw.

| Option | Description |
|--------|-------------|
| `view` | The cut-out of the picture: `[left, top, width, height]`, ten to the metre |
| `plot` | `area: [x0, y0, x1, y1]` and `lawns`, a list of areas |
| `cellar` | `y: [from, to]`, `z: [bottom, top]`, and the places along `y` of `battery`, `washer` and `tank`. Seen at the right edge of the plot |
| `windows` | By name: `wall` (`x` or `y`, where the wall looks), `at` (its position), `u: [from, to]` along the wall, `z: [bottom, top]`, `split` |
| `wires` | `pv_roof`, `pv_shed`, `grid`, `battery`: points from the source to the meter; `heatpump`, `wallbox`: from the meter to the consumer |
| `labels` | `outdoor`, `pv_roof`, `load`, `pv_shed`, `car`, `grid`, `battery`, `heatpump`: `at: [x, y, z]`, `to` (length of the line, negative is up), `shift` to the left; or `free: [left, top]` in the picture |
| `floors` | What to click for each floor: a list of blocks with `area`, `z: [bottom, top]`, and `walls: true` if another floor is on top. `cellar` comes by itself |
| `parts` | Everything else, drawn in this order, so from back to front |

Each part has a `type`:

| Part | Values |
|------|--------|
| `block` | `at: [x, y, z]`, `size: [x, y, z]`, `fills: [top, front, side]`, `faded` |
| `face` | `fill`, `points` |
| `gable` | A pitched roof with its ridge along `x`: `area`, `z: [eaves, ridge]`, `overhang` |
| `roof` | A flat or sloping roof: `area`, `thickness`, `plane: [c, kx, ky]` for the height `c + kx·x + ky·y` |
| `panels` | `source` (`pv_roof` or `pv_shed`), `at: [x, y]`, `count`, `size`, `gap`, `plane` |
| `tents` | Pairs of panels that lean against each other: `source`, `x`, `ridges`, `count`, `size`, `rise`, `plane` |
| `window` | `name` of one of the `windows` |
| `pane` | A window or door without a room: `wall`, `at`, `u`, `z` |
| `wire` | `name` of one of the `wires`, `clip` for the points of a cut-out |
| `meter`, `wallbox`, `heatpump` | `at`, and `size` for the first and the last |
| `car` | `at`, `size: [width, length]`, `cable` as points |
| `steps` | `at`, `size`, `move`, `count`, `height`, `drop` |
| `railing` | `points`, `z` |
| `bush`, `tree`, `hedge` | `at` and `radius`; also `height`; `from`, `step` and `count` |
| `pole`, `sprinkler`, `shadow` | `at` and `height`; `at`; `points` and `opacity` |

Fills are `top`, `front`, `side`, `living`, `deck`, `paving`, `lawn`, `frame`, `glass`, `shade`, `dark`,
`roof`, `roof-front` and `roof-side`.

## Configuration of the floor card

[`examples/floor.yaml`](examples/floor.yaml) is a complete page. All measures are in metres. `x` runs to
the lower right of the picture and `y` to the lower left; areas, doors and windows are `[x0, y0, x1, y1]`.

| Option | Description |
|--------|-------------|
| `outline` | Corners of the outer walls in order, as `[x, y]`. Required |
| `rooms` | The rooms, see below. Required. Whatever is not a room or a door is wall |
| `doors` | Openings between rooms: the piece of wall that is missing |
| `decks` | Balconies and terraces, each with an `area` |
| `floors` | Buttons to other pages: `name`, `path`, `icon` |
| `title` | Card title |

| Room | Description |
|------|-------------|
| `name`, `area` | Required. `short` is a shorter name for the picture |
| `label` | Place of the name as `[x, y]`, or `false` for none |
| `ground` | `wood` (default), `tile` or `stone` |
| `temperature`, `humidity` | Sensors |
| `lights` | `entity`, `name`, `icon`; with `at: [x, y]` also as a button in the picture |
| `covers` | `entity`, `name` |
| `windows` | `at`, `cover`, and the heights `sill` (0.9) and `head` (2.1) |
| `items` | Anything else: `entity`, `name`, `icon`, `when` as in `stats`, `active` for the states to highlight |
| `objects` | Blocks in the room: `at: [x, y]`, `size: [width, depth, height]`, `round`; with an `entity` they get a button |
| `stairs` | `[x0, y0, x1, y1, "-y"]`, the last being the way up |

`tap: toggle` lets a tap switch any light or item, for example a socket; `tap: more-info` stops a light
from being switched.

### Colours

Flows use the colours of Home Assistant's energy dashboard: `energy-solar-color`,
`energy-grid-consumption-color`, `energy-grid-return-color`, `energy-battery-out-color` and
`energy-battery-in-color`. A theme can change them.

## Development

There is no build step: `dist/isometric-home-card.js` is the source. `demo/` shows the card without
Home Assistant:

```bash
python3 -m http.server
```

Then open `http://localhost:8000/demo/?scenario=sunny`, or `?scenario=floor` for the floor card. The parameters are listed in the page's source.

## Credits

Drawing style after the [Home Flow Card](https://github.com/flixlix/flixlix-cards) by flixlix (MIT).
Icons from Material Design Icons. See [NOTICE.md](NOTICE.md).
