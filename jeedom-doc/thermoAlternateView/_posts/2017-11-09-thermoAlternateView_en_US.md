---
title: thermoAlternateView
author: SupraDolph
date: 2021-04-15 00:00:00 +0100
# categories: [jeedom-doc, openWrt]
# tags: []
toc: true
pin: true
lang: en_US
---

## Description

This plugin is an alternative to the standard Thermostat plugin widget. It is not a stand-alone thermostat and is not compatible with other thermostats.

## Prerequisites and dependencies

The **thermostat** plugin must be configured with at least one active thermostat.

The **agenda** plugin is optional but is necessary to display the next setpoint time.

### Configuration of the Thermostat plugin modes

The mode selector uses icons that are associated with the thermostat mode label. For an optimal display (icons), the thermostat must include modes named **Day**, **Night**, **Comfort**, **Eco**, **Boost**, **homework**, **Holiday**, **no frost**, **Comfort -2**, **Chimney**, **Bath**, **Towel**, **Shower** and/or **Absent**.

![](/jeedom-doc/{{ page.title }}/images/thermoAlternateViewConfigModes.png)

## Display

### Halo

New widgets use Halo by default. To try it on an existing widget, select **Halo** under **Template** and save. You can switch back to your previous design at any time.

![Halo — PC](/jeedom-doc/{{ page.title }}/images/Halo-PC.png)

![Halo — mobile](/jeedom-doc/{{ page.title }}/images/Halo-mobile.png){: width="382" }

### Dark

![](/jeedom-doc/{{ page.title }}/images/thermoAlternateViewDark.png)

### Light

![](/jeedom-doc/{{ page.title }}/images/thermoAlternateViewLight.png)

### DarkAtmo

![](/jeedom-doc/{{ page.title }}/images/thermoAlternateViewDarkatmo.png)

### SimpleLight

![](/jeedom-doc/{{ page.title }}/images/thermoAlternateViewSimplelight.png)

Please change the heating, cooling and suspended colors.

### SimpleDark

![](/jeedom-doc/{{ page.title }}/images/thermoAlternateViewSimpledark.png)

Please change the heating, cooling and suspended colors.

## Configuration

### Adding a widget

From the management menu, add a widget. ![](/jeedom-doc/{{ page.title }}/images/thermoAlternateViewConfigMain.png)

### General widget configuration

*   **thermoAlternateView device name** : This is the name displayed at the top of the widget
*   **Parent object** : Allows you to classify the widget in Jeedom
*   **Category** : Allows you to categorize the widget in Jeedom
*   **Activate/ Visible** : Allows you to activate/ display the widget in Jeedom
*   **Thermostat** : Allows you to select the thermostat whose widget will replace the rendering
*   **Template** : Allows you to choose the visual rendering of the widget

![](/jeedom-doc/{{ page.title }}/images/thermoAlternateViewConfigEquipement.png)

### Configuring widget options

*   **Unit** : Temperature unit displayed on the widget (default °)
*   **Use the background color of the widget** : Allows you to use the Jeedom widget color instead of the template color
*   **Display external temperature** : Allows you to display the outdoor temperature (configured in the thermostat)
*   **Display humidity** : Allows you to display the humidity level
*   **Humidity command** : Humidity command to display on the widget
*   **CO₂ sensor (ppm)** lets you select a numeric command. Clear the field to hide the reading.
*   **Show room temperature first** is available on Simple Light and Simple Dark. Tap the circle to see the other reading for five seconds.
*   **Display power** : Allows you to display the power level (configured in the thermostat)
*   **Hide modes** : Allows you not to display the mode selector switch
*   **Display the next heating setpoint (calendar)** : Displays the time of the next (experimental) heating setpoint. This feature requires the agenda plugin.
*   **Display the event name (calendar)** : Displays the event name. This feature requires the agenda plugin.
*   **Heating icon color** : Allows you to change the color of the heating icon
*   **Cooling icon color** : Allows you to change the color of the cooling icon
*   **Suspended icon color** : Allows you to change the color of the suspended mode icon
*   **Lock icon color** : Allows you to change the color of the lock icon

![](/jeedom-doc/{{ page.title }}/images/thermoAlternateViewConfigOptions.png)

## Known bugs

1.  Please clear browser caching after each update
2.  The refresh of the next setpoint does not always work

## Changelog

[V5.1.1 — Calendar and rounding in Simple layouts](https://github.com/SupraDolph/thermoalternateview/releases/tag/5.1.1) — 2026-12-27

- **Calendar** — The next setpoint shows the time and, when enabled, the event name without the icon’s HTML markup.
- **Simple Light and Simple Dark** — On desktop and mobile, the dial rounds room temperature and setpoint to one decimal place. The + and − buttons use the exact setpoint. For example, 19.75 °C appears as 19.8 °C and tapping + sends 20.75 °C.

Existing settings are preserved. Long event names may still be clipped on small desktop widgets using the older layouts.

[V5.1 — CO₂, room temperature and mobile modes](https://github.com/SupraDolph/thermoalternateview/releases/tag/5.1) — 2026-12-27

- **CO₂** — All six layouts can display CO₂ readings. Under **Options → CO₂ sensor (ppm)**, select a numeric command in ppm. Leave the field empty to hide the reading.
- **Simple Light and Simple Dark** — Enable **Show room temperature first** to change the default reading. Tap the circle to see the other value for five seconds. The heating ring now uses a visible colour with the default settings.
- **Mobile** — Scroll through modes within the widget when space is limited. Long titles are truncated. Two-decimal temperatures fit inside the Lightatmo and Darkatmo displays.
- **Dashboard** — Search for “Thermo”, “thermoAlternateView” or an equipment tag to find any layout. Searching by equipment name now also works on Halo.

Existing settings are preserved. Known layout issues on small Dark, Lightatmo and Darkatmo desktop widgets remain.

[V5.0.1 — Halo](https://github.com/SupraDolph/thermoalternateview/releases/tag/5.0.1) — 2026-12-26

Fixed an issue that could hide the Halo widget in Jeedom Designs, especially after switching templates. Reload the Design page after updating. You can keep your existing widgets and settings.

[V5.0 — Halo](https://github.com/SupraDolph/thermoalternateview/releases/tag/5.0) — 2026-12-26

*   Halo is the default for new widgets. Existing widgets keep their design.
*   Tap the dial, drag the handle or use + and − to change the setpoint in 0.5 °C steps.
*   The dial shows heating status, room temperature and the gap to the setpoint to the nearest tenth of a degree.
*   The widget adapts to its size on desktop and mobile. Controls move to the right in landscape. Small tiles use a compact layout.
*   Modes, outdoor temperature, humidity and power depend on your settings and available commands. To show the next setpoint, enable the linked calendar and the corresponding widget option.

V4.1 - 23/03s/2023

*   Heating mode doesn't appearing on page loading

V4.0 - 17/02/2023

*   Jeedom 4.4 ready (items refresh)

V3.5 - 05/11/2021

*   Add icons for other mode names: bath, towel and shower

V3.4 - 19/10/2021

*   Jeedom 4.2 ready (SVG)

V3.3

*   Bugfix when using thermostat in hysteresis mode: Power command is not available
*   Bugfix next schedule when there is no end command

V3.2

*   Bugfix when using thermostat command instead of a mode in the agenda
*   New "homework" and "chimney" modes

V3.1

*   Rounding humidity (bugfix)
*   New "boost" mode

V3.0

*   Next to the deleted humidity command from the plugin thermostat, adding it into configuration options

V2.9

*   On SimpleLight/Dark : Internal temperature was not refreshed

V2.8

*   Re-order modes
*   On SimpleLight/Dark : Display temperature when off

V2.7

*   Add objects in design mode
*   Bugfixes for SimpleLight & SimpleDark

V2.6

*   Bugfix humidity percent display
*   Add templates SimpleLight & SimpleDark

V2.5

*   Bugfixes
*   SVG loading review to avoid ghosting picture

V2.4

*   Jeedom v4 compliant
*   php 7.3 compliant

V2.3

*   WARNING : Please release the browser caching and validate each thermoAlternateView configuration before to use !
*   Add new darkatmo skin
*   Fix visual issues

V2.2

*   Power display
*   Bugfix mobile view for Dark template

V2.1

*   Bugfix

V2.0

*   Space optimization
*   Translation into US
*   Adding humidity

V1.12

*   Bugfix inactive agendas
*   New feature : Event name

V1.11

*   Bugfix widget size at initialization
*   Bugfix related to inactive agendas

V1.10

*   Add documentation
*   Bugfix "Category"

V1.9

*   Display of statistics in dialog mode
*   Adding categories (e.g. heating) in the widget configuration

V1.8

*   Put a fan icon in cold mode and manage its color
*   Addition of Frost Protection and Comfort -2 modes
*   In the back office, image factorization for the different visuals

V1.7

*   Choice of unit (°, %)
*   Display the next agenda change
*   Management of the "vacation" mode

V1.6

*   Add the link to the temperature control history
*   Color of the lock button
*   Suspended mode management

V1.5

*   Change the color of the icon on the market: Visual identity required by developer
*   Add icons for other mode names: day and night

V1.4

*   Support for advanced Widget display configuration
*   Possibility to hide the modes
*   Possibility to change the color of the heating flame

V1.3

*   Bug fix on dark template lock button

V1.2

*   Code invoicing
*   Adding Dark plugin
*   Adding the outside temperature

V1.1

*   Bug fix
*   Adding the mobile view
*   Added link to statistics

V1.0

*   Initial version